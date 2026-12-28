import QtQuick
import QtQuick.Controls
import QtQuick.Layouts
import Quickshell
import Quickshell.Io
import qs.Commons
import qs.Commons as Commons
import qs.Ui
import "Catalog.js" as Catalog

Panel {
  id: root
  moduleName: "gtwsingh.tui-hub"
  ipcTarget: "gtwsingh.tui-hub"
  manageIpc: false

  readonly property bool previewMode: moduleName === "preview"
  readonly property color foreground: bar ? bar.foreground : Commons.Color.popups.text
  readonly property color accent: Commons.Color.accent
  readonly property color urgent: bar ? bar.urgent : Commons.Color.urgent
  readonly property color warning: Commons.Color.warning
  readonly property color dim: Qt.darker(foreground, 1.45)
  readonly property string fontFamily: bar ? bar.fontFamily : Style.font.family

  // Configurable properties (bound to shell.json settings, also overridable via --set in preview)
  property string iconStyle: String(setting("iconStyle", "terminal-box"))
  property bool showCount: setting("showCount", false) === true
  property string configuredTerminal: Catalog.normalizeTerminal(setting("terminal", "omarchy"))
  property string customTerminal: String(setting("customTerminal", "")).trim()
  property bool closeOnLaunch: setting("closeOnLaunch", true) !== false

  // "installed" (click launches) or "available" (click installs)
  property string activeTab: "installed"
  readonly property bool installedTab: activeTab !== "available"

  // Ids pinned to the front of the Installed tab, in pinned order.
  property var favorites: []

  // After an install or uninstall, rescan until this time so the tile moves
  // to the other tab once the package manager finishes.
  property double settleUntil: 0

  // Scan + sudo state
  property bool scanReady: false
  property bool scanPending: false
  property var availableMap: ({})
  property int installedCount: 0
  property int totalCount: Catalog.ALL_ITEMS.length
  property string detectedTerminal: ""
  property string omarchyTerminal: ""
  property bool sudoActive: false
  property bool sudoProbePending: false

  // Panel interaction state
  property bool searchOpen: false
  property string searchQuery: ""
  property int cursorIndex: -1
  property bool cursorActive: false
  property int hoveredIndex: -1

  readonly property string barGlyph: Catalog.iconForStyle(iconStyle)
  readonly property string barCountLabel: showCount && (scanReady || installedCount > 0)
    ? Commons.I18n.formatNumber(installedCount)
    : ""

  readonly property var tabItems: Catalog.filterItems(
    availableMap,
    scanReady,
    activeTab,
    searchQuery,
    function(key) { return strings.t(key) }
  )
  readonly property var visibleItems: installedTab ? Catalog.favoritesFirst(tabItems, favorites) : tabItems

  readonly property var activeItem: {
    var idx = hoveredIndex >= 0 ? hoveredIndex : (cursorActive ? cursorIndex : -1)
    if (idx < 0 || idx >= visibleItems.length) return null
    return visibleItems[idx]
  }

  readonly property string terminalLabel: {
    if (configuredTerminal === "custom") {
      return customTerminal !== "" ? strings.t("footer.terminal.custom") : strings.t("footer.terminal.customUnset")
    }
    if (configuredTerminal === "omarchy") {
      return omarchyTerminal !== ""
        ? strings.t("footer.terminal.omarchy").arg(omarchyTerminal)
        : strings.t("footer.terminal.omarchyDefault")
    }
    if (configuredTerminal === "auto") {
      return detectedTerminal !== ""
        ? strings.t("footer.terminal.auto").arg(detectedTerminal)
        : strings.t("footer.terminal.autoDefault")
    }
    return configuredTerminal
  }

  readonly property string barTooltipText: {
    var lines = [strings.t("title")]
    if (scanReady || installedCount > 0) {
      lines.push(
        strings.t("tooltip.available")
          .arg(Commons.I18n.formatNumber(installedCount))
          .arg(Commons.I18n.formatNumber(totalCount))
      )
      lines.push(strings.t("tooltip.terminal").arg(Catalog.neutralizeMarkup(terminalLabel, 48)))
    } else {
      lines.push(strings.t("tooltip.scanning"))
    }
    lines.push(strings.t("tooltip.actions"))
    return Catalog.neutralizeMarkup(lines.join("\n"), 320)
  }

  implicitWidth: button.implicitWidth
  implicitHeight: button.implicitHeight

  component PlainText: Text {
    textFormat: Text.PlainText
  }

  Commons.Translations {
    id: strings
    directory: Qt.resolvedUrl("i18n")
  }

  function urlToPath(url) {
    return decodeURIComponent(String(url || "").replace(/^file:\/\//, ""))
  }

  function scriptPath(relPath) {
    return urlToPath(Qt.resolvedUrl(relPath))
  }

  function accentColorFor(role, available) {
    if (!available) return root.dim
    if (role === "urgent") return root.urgent
    if (role === "warning") return root.warning
    if (role === "accent") return root.accent
    return root.foreground
  }

  function rescan() {
    if (root.previewMode) return
    if (scanProc.running) {
      root.scanPending = true
      return
    }
    root.scanPending = false
    scanProc.outputBuffer = ""
    scanProc.running = true
  }

  function probeSudo() {
    if (root.previewMode) return
    if (sudoStatusProc.running) {
      root.sudoProbePending = true
      return
    }
    root.sudoProbePending = false
    sudoStatusProc.running = true
  }

  function toggleSudo() {
    if (root.previewMode) return
    if (root.sudoActive) {
      if (sudoDisableProc.running) return
      sudoDisableProc.running = true
    } else {
      root.close()
      Util.execArgv([
        "omarchy-launch-tui",
        "--app-id=org.omarchy.tui-hub.sudo",
        "--title=Passwordless Sudo",
        "omarchy-sudo-passwordless"
      ])
    }
  }

  function setTab(tab) {
    if (activeTab === tab) return
    hoveredIndex = -1
    cursorActive = false
    activeTab = tab
    cursorIndex = visibleItems.length > 0 ? 0 : -1
    if (panel.loadedContent && panel.loadedContent.resetScroll) panel.loadedContent.resetScroll()
  }

  function toggleFavorite(item) {
    if (root.previewMode || !item || !item.available) return
    favorites = Catalog.toggleFavorite(favorites, item.id)
    favoritesFile.setText(JSON.stringify(favorites) + "\n")
  }

  // Installs or uninstalls in a terminal, where pacman or the AUR helper asks
  // for confirmation and the sudo password before anything changes.
  function requestPkg(item, action) {
    if (root.previewMode || !item) return
    if (item.available !== (action === "uninstall")) return
    var argv = [
      root.scriptPath("scripts/launch"),
      root.configuredTerminal,
      root.customTerminal,
      strings.t("terminal." + action).arg(item.title),
      "false",
      "true",
      "--",
      root.scriptPath("scripts/pkg"),
      action,
      item.command,
      item.title
    ]
    if (action === "install") argv.push(item.source, item.pkg)

    Util.execArgv(argv)
    root.settleUntil = Date.now() + 180000
    settleTimer.restart()
    if (root.closeOnLaunch) root.close()
  }

  function activateItem(item) {
    if (!item) return
    if (item.available) launchItem(item)
    else requestPkg(item, "install")
  }

  function launchItem(item) {
    if (!item || !item.available) return
    var execTarget = item.pluginScript && item.pluginScript !== ""
      ? root.scriptPath(item.pluginScript)
      : item.command

    var argv = [
      root.scriptPath("scripts/launch"),
      root.configuredTerminal,
      root.customTerminal,
      item.title,
      item.needsRoot ? "true" : "false",
      item.pauseOnExit ? "true" : "false",
      "--",
      execTarget
    ]
    if (item.args && item.args.length > 0) {
      for (var i = 0; i < item.args.length; i++) argv.push(String(item.args[i]))
    }

    Util.execArgv(argv)
    if (root.closeOnLaunch) root.close()
  }

  function clampCursor() {
    var count = visibleItems.length
    if (count === 0) {
      cursorIndex = -1
      cursorActive = false
      return
    }
    if (cursorIndex >= count) cursorIndex = count - 1
    if (cursorIndex < 0 && cursorActive) cursorIndex = 0
  }

  function moveCursor(dx, dy) {
    var count = visibleItems.length
    if (count === 0) return
    if (!cursorActive || cursorIndex < 0) {
      cursorActive = true
      cursorIndex = 0
    } else {
      cursorIndex = Catalog.moveGridIndex(cursorIndex, dx, dy, count, Catalog.GRID_COLUMNS)
    }
    if (panel.loadedContent && panel.loadedContent.revealCursor) {
      panel.loadedContent.revealCursor(cursorIndex)
    }
  }

  function activateCursor() {
    if (cursorIndex < 0 || cursorIndex >= visibleItems.length) return
    activateItem(visibleItems[cursorIndex])
  }

  function openSearch() {
    searchOpen = true
    if (panel.loadedContent && panel.loadedContent.focusSearch) {
      Qt.callLater(panel.loadedContent.focusSearch)
    }
  }

  function closeSearch(refocusPanel) {
    searchOpen = false
    searchQuery = ""
    if (refocusPanel && panel.loadedContent) {
      Qt.callLater(function() {
        if (panel.loadedContent) panel.loadedContent.forceActiveFocus()
      })
    }
  }

  onVisibleItemsChanged: clampCursor()

  onOpenedChanged: {
    if (opened) {
      activeTab = "installed"
      hoveredIndex = -1
      cursorActive = false
      cursorIndex = visibleItems.length > 0 ? 0 : -1
      rescan()
      probeSudo()
    } else {
      hoveredIndex = -1
      cursorActive = false
      searchOpen = false
      searchQuery = ""
    }
  }

  Component.onCompleted: {
    if (!previewMode) {
      rescan()
    }
  }

  FileView {
    id: favoritesFile
    path: (Quickshell.env("XDG_STATE_HOME") || Quickshell.env("HOME") + "/.local/state") + "/omarchy/tui-hub-favorites.json"
    watchChanges: true
    atomicWrites: true
    printErrors: false
    onLoaded: root.favorites = Catalog.parseFavorites(text())
    onLoadFailed: root.favorites = []
    onFileChanged: reload()
  }

  Timer {
    id: settleTimer
    interval: 5000
    repeat: true
    onTriggered: {
      root.rescan()
      if (Date.now() >= root.settleUntil) stop()
    }
  }

  Process {
    id: scanProc
    property string outputBuffer: ""
    command: [root.scriptPath("scripts/scan")].concat(Catalog.scanEntries())
    stdout: SplitParser {
      onRead: function(line) {
        if (scanProc.outputBuffer.length < Catalog.MAX_SCAN_BYTES) {
          scanProc.outputBuffer += line
        }
      }
    }
    onExited: function(code) {
      if (code === 0 && scanProc.outputBuffer !== "") {
        var parsed = Catalog.parseScanOutput(scanProc.outputBuffer)
        if (parsed) {
          root.availableMap = parsed.available
          root.installedCount = parsed.installedCount
          root.totalCount = parsed.totalCount
          root.detectedTerminal = parsed.detectedTerminal
          root.omarchyTerminal = parsed.omarchyTerminal
          root.scanReady = true
        }
      }
      if (root.scanPending) {
        root.scanPending = false
        Qt.callLater(root.rescan)
      }
    }
  }

  Process {
    id: sudoStatusProc
    command: ["omarchy-sudo-passwordless", "--active"]
    onExited: function(exitCode, exitStatus) {
      root.sudoActive = exitCode === 0 && exitStatus === 0
      if (root.sudoProbePending) {
        root.sudoProbePending = false
        Qt.callLater(root.probeSudo)
      }
    }
  }

  Process {
    id: sudoDisableProc
    command: ["omarchy-sudo-passwordless", "--disable"]
    onExited: function(exitCode, exitStatus) {
      if (exitCode !== 0 || exitStatus !== 0) {
        Util.execArgv([
          "omarchy-notification-send",
          Catalog.neutralizeMarkup(strings.t("title"), 64),
          Catalog.neutralizeMarkup(strings.t("notify.sudoDisableFailed"), 160)
        ])
      }
      root.probeSudo()
    }
  }

  ShellIpc {
    target: "gtwsingh.tui-hub"

    function open(): void { root.open() }
    function close(): void { root.close() }
    function show(): void { root.open() }
    function hide(): void { root.close() }
    function toggle(): void { root.toggle() }
    function rescan(): void { root.rescan() }
  }

  BarIconButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    text: root.barGlyph
    labelText: root.barCountLabel
    tooltipText: root.barTooltipText
    onPressed: function(mouseButton) {
      if (mouseButton === Qt.RightButton) {
        root.rescan()
        root.probeSudo()
      } else if (mouseButton === Qt.LeftButton) {
        root.toggle()
      }
    }
  }

  KeyboardPanel {
    id: panel
    anchorItem: button
    owner: root
    bar: root.bar
    open: root.opened
    focusTarget: panel.loadedContent
    contentWidth: panel.fittedContentWidth(Style.space(888))
    contentHeight: panel.fittedContentHeight(panel.loadedContentHeight)

    content: PanelKeyCatcher {
      id: keyCatcher
      implicitHeight: mainColumn.implicitHeight
      anchors.fill: parent
      blocked: searchField.activeFocus

      function focusSearch() {
        searchField.forceActiveFocus()
      }

      function resetScroll() {
        gridFlick.contentY = 0
      }

      function revealCursor(idx) {
        if (idx < 0) return
        var row = Math.floor(idx / Catalog.GRID_COLUMNS)
        var rowStride = Style.space(82) + Style.space(8)
        var topY = row * rowStride
        var bottomY = topY + Style.space(82)
        if (topY < gridFlick.contentY) {
          Util.clampContentY(gridFlick, topY)
        } else if (bottomY > gridFlick.contentY + gridFlick.height) {
          Util.clampContentY(gridFlick, bottomY - gridFlick.height)
        }
      }

      onMoveRequested: function(dx, dy) {
        root.moveCursor(dx, dy)
      }
      onActivateRequested: {
        if (!root.cursorActive && root.visibleItems.length > 0) {
          root.cursorActive = true
          root.cursorIndex = 0
        }
        root.activateCursor()
      }
      onDeleteRequested: {
        if (root.cursorActive && root.installedTab) {
          root.requestPkg(root.visibleItems[root.cursorIndex], "uninstall")
        }
      }
      onCloseRequested: {
        if (root.searchOpen) root.closeSearch(true)
        else root.close()
      }
      onTabRequested: function(direction) {
        root.switchPanel(direction)
      }
      onTextKey: function(text, modifiers) {
        if ((modifiers & (Qt.AltModifier | Qt.MetaModifier)) !== 0) return
        if (text === "/" || ((modifiers & Qt.ControlModifier) && (text === "f" || text === "F"))) {
          root.openSearch()
          return
        }
        if (text === "r" || text === "R") {
          root.rescan()
          root.probeSudo()
          return
        }
        if (text === "f" || text === "F") {
          var item = root.cursorActive ? root.visibleItems[root.cursorIndex] : null
          if (!item || !item.available) return
          root.toggleFavorite(item)
          // Keep the cursor on the tile it just moved.
          root.cursorIndex = root.visibleItems.findIndex(function(other) { return other.id === item.id })
          revealCursor(root.cursorIndex)
          return
        }
        if (text === "u" || text === "U") {
          root.setTab(root.installedTab ? "available" : "installed")
          return
        }
      }

      Column {
        id: mainColumn
        width: parent.width
        spacing: Style.space(10)

        PanelHero {
          width: parent.width
          title: strings.t("title")
          meta: root.scanReady
            ? strings.tn("subtitle.ready", root.installedCount).arg(Commons.I18n.formatNumber(root.installedCount))
            : strings.t("subtitle.fallback")
          foreground: root.foreground
          fontFamily: root.fontFamily

          iconComponent: Component {
            BorderSurface {
              implicitWidth: Style.space(34)
              implicitHeight: Style.space(34)
              radius: Style.cornerRadius > 0 ? Math.min(Style.cornerRadius, Style.space(9)) : Style.space(6)
              color: Util.alpha(root.accent, 0.14)
              borderSpec: Border.controlSpec("normal", root.accent, root.accent)

              PlainText {
                anchors.centerIn: parent
                text: root.barGlyph
                color: root.accent
                font.family: root.fontFamily
                font.pixelSize: Style.font.title
              }
            }
          }

          trailingControl: Component {
            Row {
              spacing: Style.space(4)

              PanelActionButton {
                iconText: root.sudoActive ? "󰻌" : "󰦝"
                tooltipText: root.sudoActive ? strings.t("header.sudo.active") : strings.t("header.sudo.off")
                foreground: root.sudoActive ? root.urgent : root.foreground
                hoverColor: root.sudoActive ? root.urgent : root.foreground
                fontFamily: root.fontFamily
                bordered: true
                outlined: root.sudoActive
                onClicked: root.toggleSudo()
              }

              PanelActionButton {
                iconText: "󰍉"
                tooltipText: root.searchOpen ? strings.t("header.search.close") : strings.t("header.search.open")
                foreground: root.foreground
                fontFamily: root.fontFamily
                bordered: true
                outlined: root.searchOpen
                onClicked: {
                  if (root.searchOpen) root.closeSearch(true)
                  else root.openSearch()
                }
              }

              PanelActionButton {
                iconText: "󰑐"
                tooltipText: strings.t("header.rescan")
                foreground: root.foreground
                fontFamily: root.fontFamily
                bordered: true
                onClicked: {
                  root.rescan()
                  root.probeSudo()
                }
              }
            }
          }
        }

        ButtonGroup {
          focusable: false
          foreground: root.foreground
          accent: root.accent
          fontFamily: root.fontFamily
          value: root.activeTab
          options: [
            {
              value: "installed",
              label: strings.t("tab.installed").arg(Commons.I18n.formatNumber(root.installedCount))
            },
            {
              value: "available",
              label: strings.t("tab.available").arg(Commons.I18n.formatNumber(root.totalCount - root.installedCount))
            }
          ]
          onChanged: function(value) { root.setTab(value) }
        }

        // Collapsible search bar
        RowLayout {
          id: searchRow
          width: parent.width
          visible: root.searchOpen
          spacing: Style.space(6)

          TextField {
            id: searchField
            Layout.fillWidth: true
            placeholderText: strings.t("search.placeholder")
            foreground: root.foreground
            accent: root.accent
            font.family: root.fontFamily
            text: root.searchQuery
            onTextEdited: {
              root.searchQuery = text
              root.cursorIndex = root.visibleItems.length > 0 ? 0 : -1
              root.cursorActive = root.visibleItems.length > 0
            }
            Keys.onEscapePressed: function(event) {
              if (root.searchQuery !== "") {
                root.searchQuery = ""
              } else {
                root.closeSearch(true)
              }
              event.accepted = true
            }
            Keys.onDownPressed: function(event) {
              if (root.visibleItems.length > 0) {
                root.cursorActive = true
                if (root.cursorIndex < 0) root.cursorIndex = 0
                keyCatcher.forceActiveFocus()
              }
              event.accepted = true
            }
            Keys.onReturnPressed: function(event) {
              if (root.visibleItems.length > 0) {
                var idx = root.cursorIndex >= 0 ? root.cursorIndex : 0
                root.activateItem(root.visibleItems[idx])
              }
              event.accepted = true
            }
          }

          PanelActionButton {
            visible: root.searchQuery !== ""
            iconText: "󰅖"
            tooltipText: strings.t("search.clear")
            foreground: root.foreground
            fontFamily: root.fontFamily
            bordered: true
            onClicked: {
              root.searchQuery = ""
              searchField.forceActiveFocus()
            }
          }
        }

        PanelSeparator {
          foreground: root.foreground
        }

        // Tile grid for the active tab (or empty state)
        Flickable {
          id: gridFlick
          width: parent.width
          readonly property real innerHeight: root.visibleItems.length > 0 ? tileGrid.implicitHeight : emptyCard.implicitHeight
          height: Math.min(Style.space(540), innerHeight)
          contentWidth: width
          contentHeight: innerHeight
          clip: true
          boundsBehavior: Flickable.StopAtBounds
          flickableDirection: Flickable.VerticalFlick
          interactive: contentHeight > height

          WheelScroll {
            flickable: gridFlick
            stepHeight: Style.space(45)
          }

          ScrollBar.vertical: ScrollBar {
            policy: gridFlick.contentHeight > gridFlick.height ? ScrollBar.AsNeeded : ScrollBar.AlwaysOff
          }

          Grid {
            id: tileGrid
            visible: root.visibleItems.length > 0
            width: gridFlick.width
            columns: Catalog.GRID_COLUMNS
            columnSpacing: Style.space(8)
            rowSpacing: Style.space(8)

            Repeater {
              model: root.visibleItems

              delegate: CursorSurface {
                id: tile
                required property var modelData
                required property int index

                readonly property bool isAvailable: modelData.available === true
                readonly property bool isFavorite: isAvailable && root.favorites.indexOf(modelData.id) !== -1
                readonly property color tileAccent: root.accentColorFor(modelData.accent, true)
                readonly property bool isHighlighted: root.hoveredIndex === index
                  || (root.cursorActive && root.cursorIndex === index)

                width: Math.floor((tileGrid.width - tileGrid.columnSpacing * (Catalog.GRID_COLUMNS - 1)) / Catalog.GRID_COLUMNS)
                height: Style.space(82)
                bordered: true
                hasCursor: isHighlighted
                borderSpec: isFavorite
                  ? Border.flat(root.accent, Math.max(2, Style.normalBorderWidth))
                  : Border.controlSpec(isHighlighted ? "hover-cursor" : "normal", foreground, accent)
                foreground: root.foreground
                accent: tileAccent
                opacity: isAvailable || isHighlighted ? 1.0 : 0.55

                // Root ("S") indicator badge in top-start corner for sudo TUIs
                BorderSurface {
                  visible: tile.modelData.needsRoot === true
                  anchors.top: parent.top
                  anchors.left: parent.left
                  anchors.topMargin: Style.space(7)
                  anchors.leftMargin: Style.space(7)
                  width: Style.space(16)
                  height: Style.space(16)
                  radius: Style.space(4)
                  color: Util.alpha(root.urgent, 0.18)
                  borderSpec: Border.controlSpec("selected", root.urgent, root.urgent)

                  PlainText {
                    anchors.centerIn: parent
                    text: strings.t("tile.rootBadge")
                    color: root.urgent
                    font.family: root.fontFamily
                    font.pixelSize: Math.max(8, Style.space(9))
                    font.bold: true
                  }
                }

                Column {
                  anchors.centerIn: parent
                  width: parent.width - Style.space(12)
                  spacing: Style.space(6)

                  BorderSurface {
                    anchors.horizontalCenter: parent.horizontalCenter
                    width: Style.space(36)
                    height: Style.space(36)
                    radius: Style.cornerRadius > 0 ? Math.min(Style.cornerRadius, Style.space(8)) : Style.space(6)
                    color: Util.alpha(tile.tileAccent, 0.14)
                    borderSpec: Border.none()

                    PlainText {
                      anchors.centerIn: parent
                      text: tile.modelData.glyph
                      color: tile.tileAccent
                      font.family: root.fontFamily
                      font.pixelSize: Style.space(20)
                    }
                  }

                  PlainText {
                    width: parent.width
                    horizontalAlignment: Text.AlignHCenter
                    text: tile.modelData.title
                    color: root.foreground
                    font.family: root.fontFamily
                    font.pixelSize: Style.font.bodySmall
                    font.bold: true
                    elide: Text.ElideRight
                  }
                }

                MouseArea {
                  id: tileMouse
                  anchors.fill: parent
                  hoverEnabled: true
                  cursorShape: Qt.PointingHandCursor
                  onEntered: {
                    root.hoveredIndex = tile.index
                    root.cursorActive = true
                    root.cursorIndex = tile.index
                  }
                  onExited: {
                    if (root.hoveredIndex === tile.index) root.hoveredIndex = -1
                  }
                  acceptedButtons: Qt.LeftButton | Qt.MiddleButton
                  onClicked: function(mouse) {
                    if (mouse.button === Qt.MiddleButton) root.toggleFavorite(tile.modelData)
                    else root.activateItem(tile.modelData)
                  }
                }

                // Above tileMouse so it takes its own clicks. It follows the
                // cursor, not the hover, which ends when the pointer reaches it.
                PanelActionButton {
                  visible: tile.isAvailable && root.cursorActive && root.cursorIndex === tile.index
                  anchors.top: parent.top
                  anchors.right: parent.right
                  anchors.margins: Style.space(3)
                  iconText: "󰩺"
                  tooltipText: strings.t("tile.uninstall").arg(tile.modelData.title)
                  foreground: root.dim
                  hoverColor: root.urgent
                  fontFamily: root.fontFamily
                  fontSize: Style.font.body
                  onClicked: root.requestPkg(tile.modelData, "uninstall")
                }

                PlainText {
                  visible: !tile.isAvailable && tile.isHighlighted
                  anchors.top: parent.top
                  anchors.right: parent.right
                  anchors.margins: Style.space(7)
                  text: "󰇚"
                  color: root.accent
                  font.family: root.fontFamily
                  font.pixelSize: Style.font.body
                }

                PanelToolTip {
                  visible: tileMouse.containsMouse
                  fontFamily: root.fontFamily
                  text: {
                    var head = tile.isAvailable
                      ? strings.t("tile.launch").arg(tile.modelData.title).arg(Catalog.commandPreview(tile.modelData))
                      : strings.t("tile.install").arg(tile.modelData.title).arg(Catalog.packageLabel(tile.modelData))
                    return tile.modelData.subtitle !== "" ? (head + "\n" + tile.modelData.subtitle) : head
                  }
                }
              }
            }
          }

          BorderSurface {
            id: emptyCard
            visible: root.visibleItems.length === 0
            width: gridFlick.width
            implicitHeight: emptyCol.implicitHeight + Style.space(32)
            radius: Style.cornerRadius
            color: Style.normalFillFor(root.foreground, root.accent)
            borderSpec: Border.controlSpec("normal", root.foreground, root.accent)

            Column {
              id: emptyCol
              anchors.centerIn: parent
              width: parent.width - Style.space(28)
              spacing: Style.space(6)

              PlainText {
                anchors.horizontalCenter: parent.horizontalCenter
                text: root.barGlyph
                color: root.dim
                font.family: root.fontFamily
                font.pixelSize: Style.font.display
              }

              PlainText {
                width: parent.width
                horizontalAlignment: Text.AlignHCenter
                text: !root.scanReady
                  ? strings.t("empty.scanning")
                  : root.searchQuery.trim() !== ""
                    ? strings.t("empty.noMatch").arg(root.searchQuery.trim())
                    : strings.t(root.installedTab ? "empty.none" : "empty.allInstalled")
                color: root.foreground
                font.family: root.fontFamily
                font.pixelSize: Style.font.body
                font.bold: true
                elide: Text.ElideRight
              }

              PlainText {
                visible: root.scanReady
                width: parent.width
                horizontalAlignment: Text.AlignHCenter
                text: root.searchQuery.trim() !== ""
                  ? strings.t("empty.noMatchHint")
                  : strings.t(root.installedTab ? "empty.noneHint" : "empty.allInstalledHint")
                color: root.dim
                font.family: root.fontFamily
                font.pixelSize: Style.font.bodySmall
                wrapMode: Text.WordWrap
              }
            }
          }
        }

        PanelSeparator {
          foreground: root.foreground
        }

        // Footer: hovered/selected TUI preview + terminal indicator
        RowLayout {
          width: parent.width
          spacing: Style.space(8)

          PlainText {
            Layout.fillWidth: true
            text: root.activeItem
              ? ((root.activeItem.available ? Catalog.commandPreview(root.activeItem) : Catalog.packageLabel(root.activeItem))
                + " · " + root.activeItem.subtitle)
              : strings.t(root.installedTab ? "footer.hint" : "footer.hintAvailable")
            color: root.dim
            font.family: root.fontFamily
            font.pixelSize: Style.font.caption
            elide: Text.ElideRight
          }

          PlainText {
            text: root.terminalLabel
            color: root.dim
            font.family: root.fontFamily
            font.pixelSize: Style.font.caption
            font.bold: true
          }
        }
      }
    }
  }
}
