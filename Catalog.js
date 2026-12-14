.pragma library

var GRID_COLUMNS = 4
var MAX_TEXT_LENGTH = 160
var MAX_SCAN_BYTES = 16384

var ICON_GLYPHS = {
  "terminal-box": "󰆍",
  "terminal-prompt": "󰞷",
  "command": "󰘳"
}

var VALID_TERMINALS = [
  "omarchy",
  "auto",
  "alacritty",
  "kitty",
  "rio",
  "foot",
  "ghostty",
  "wezterm",
  "konsole",
  "custom"
]

var SECTIONS = [
  {
    id: "monitors",
    labelKey: "section.monitors",
    items: [
      {
        id: "btop",
        title: "btop",
        command: "btop",
        args: [],
        subtitleKey: "tui.btop",
        glyph: "󰐰",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "bottom",
        title: "bottom",
        command: "btm",
        args: [],
        subtitleKey: "tui.bottom",
        glyph: "󰄪",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "htop",
        title: "htop",
        command: "htop",
        args: [],
        subtitleKey: "tui.htop",
        glyph: "󰻠",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "atop",
        title: "atop",
        command: "atop",
        args: [],
        subtitleKey: "tui.atop",
        glyph: "󰗶",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "gtop",
        title: "gtop",
        command: "gtop",
        args: [],
        subtitleKey: "tui.gtop",
        glyph: "󰊚",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "s-tui",
        title: "s-tui",
        command: "s-tui",
        args: [],
        subtitleKey: "tui.s-tui",
        glyph: "󰔏",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "iotop",
        title: "iotop",
        command: "iotop",
        args: [],
        subtitleKey: "tui.iotop",
        glyph: "󰋊",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false
      },
      {
        id: "powertop",
        title: "powertop",
        command: "powertop",
        args: [],
        subtitleKey: "tui.powertop",
        glyph: "󱐋",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "sysinfo",
    labelKey: "section.sysinfo",
    items: [
      {
        id: "cpufetch",
        title: "cpufetch",
        command: "cpufetch",
        args: [],
        subtitleKey: "tui.cpufetch",
        glyph: "󰘚",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: true
      }
    ]
  },
  {
    id: "files",
    labelKey: "section.files",
    items: [
      {
        id: "yazi",
        title: "yazi",
        command: "yazi",
        args: [],
        subtitleKey: "tui.yazi",
        glyph: "󰝰",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "ranger",
        title: "ranger",
        command: "ranger",
        args: [],
        subtitleKey: "tui.ranger",
        glyph: "󰉓",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "nnn",
        title: "nnn",
        command: "nnn",
        args: [],
        subtitleKey: "tui.nnn",
        glyph: "󰉋",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "mc",
        title: "MC",
        command: "mc",
        args: [],
        subtitleKey: "tui.mc",
        glyph: "󰯌",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "services",
    labelKey: "section.services",
    items: [
      {
        id: "systemctl-tui",
        title: "systemctl",
        command: "systemctl-tui",
        args: [],
        subtitleKey: "tui.systemctl-tui",
        glyph: "󰒋",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "devices",
    labelKey: "section.devices",
    items: [
      {
        id: "wiremix",
        title: "wiremix",
        command: "wiremix",
        args: [],
        subtitleKey: "tui.wiremix",
        glyph: "󰕾",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "bluetui",
        title: "bluetui",
        command: "bluetui",
        args: [],
        subtitleKey: "tui.bluetui",
        glyph: "󰂯",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "packages",
    labelKey: "section.packages",
    items: [
      {
        id: "pacseek",
        title: "pacseek",
        command: "pacseek",
        args: [],
        subtitleKey: "tui.pacseek",
        glyph: "󰏖",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "gpk",
        title: "gpk",
        command: "gpk",
        args: [],
        subtitleKey: "tui.gpk",
        glyph: "󰏗",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      },
      {
        id: "plaza",
        title: "plaza",
        command: "plaza",
        args: [],
        subtitleKey: "tui.plaza",
        glyph: "󰓜",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "reference",
    labelKey: "section.reference",
    items: [
      {
        id: "tldr",
        title: "tldr",
        command: "tldr",
        pluginScript: "scripts/tldr-tui",
        args: [],
        subtitleKey: "tui.tldr",
        glyph: "󰗚",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  },
  {
    id: "workspace",
    labelKey: "section.workspace",
    items: [
      {
        id: "zellij",
        title: "zellij",
        command: "zellij",
        args: [],
        subtitleKey: "tui.zellij",
        glyph: "󰕮",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false
      }
    ]
  }
]

function allItems() {
  var out = []
  for (var i = 0; i < SECTIONS.length; i++) {
    var section = SECTIONS[i]
    for (var j = 0; j < section.items.length; j++) {
      var item = section.items[j]
      out.push({
        id: item.id,
        title: item.title,
        command: item.command,
        pluginScript: item.pluginScript || "",
        args: item.args || [],
        subtitleKey: item.subtitleKey,
        glyph: item.glyph,
        accent: item.accent,
        needsRoot: item.needsRoot === true,
        pauseOnExit: item.pauseOnExit === true,
        sectionId: section.id,
        sectionLabelKey: section.labelKey
      })
    }
  }
  return out
}

var ALL_ITEMS = allItems()

function iconForStyle(style) {
  return ICON_GLYPHS[String(style || "")] || ICON_GLYPHS["terminal-box"]
}

function normalizeTerminal(value) {
  var s = String(value || "").trim().toLowerCase()
  for (var i = 0; i < VALID_TERMINALS.length; i++) {
    if (VALID_TERMINALS[i] === s) return s
  }
  return "omarchy"
}

// Neutralize markup-shaped strings before passing dynamic text to any shared
// Omarchy tooltip or notification sink whose internal Text format we cannot
// force to PlainText. Preserves readable content while preventing tag parsing.
function neutralizeMarkup(value, maxLen) {
  var limit = maxLen && maxLen > 0 ? maxLen : MAX_TEXT_LENGTH
  var s = String(value === undefined || value === null ? "" : value)
  s = s.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
  s = s.replace(/&/g, "\uFF06").replace(/</g, "\u2039").replace(/>/g, "\u203A")
  if (s.length > limit) s = s.slice(0, limit - 1) + "\u2026"
  return s
}

function sanitizeIdentifier(value, maxLen) {
  var limit = maxLen && maxLen > 0 ? maxLen : 64
  var s = String(value || "").trim().replace(/[^A-Za-z0-9._-]/g, "")
  return s.slice(0, limit)
}

function parseScanOutput(raw) {
  var text = String(raw || "")
  if (text.length === 0 || text.length > MAX_SCAN_BYTES) return null

  var parsed
  try {
    parsed = JSON.parse(text)
  } catch (e) {
    return null
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null

  var rawAvail = parsed.available && typeof parsed.available === "object" ? parsed.available : {}
  var available = {}
  var installedCount = 0
  for (var i = 0; i < ALL_ITEMS.length; i++) {
    var item = ALL_ITEMS[i]
    var ok = rawAvail[item.id] === true
    available[item.id] = ok
    if (ok) installedCount += 1
  }

  return {
    available: available,
    installedCount: installedCount,
    totalCount: ALL_ITEMS.length,
    detectedTerminal: sanitizeIdentifier(parsed.detectedTerminal, 48),
    omarchyTerminal: sanitizeIdentifier(parsed.omarchyTerminal, 48)
  }
}

function matchesQuery(item, sectionLabel, subtitleText, query) {
  var q = String(query || "").trim().toLowerCase()
  if (q === "") return true
  if (String(item.title || "").toLowerCase().indexOf(q) !== -1) return true
  if (String(item.command || "").toLowerCase().indexOf(q) !== -1) return true
  if (String(subtitleText || "").toLowerCase().indexOf(q) !== -1) return true
  if (String(sectionLabel || "").toLowerCase().indexOf(q) !== -1) return true
  return false
}

function filterItems(availableMap, scanReady, showUnavailable, query, translateFn) {
  var t = typeof translateFn === "function" ? translateFn : function(k) { return k }
  var out = []
  for (var i = 0; i < ALL_ITEMS.length; i++) {
    var item = ALL_ITEMS[i]
    var available = scanReady ? (availableMap && availableMap[item.id] === true) : true
    if (!available && !showUnavailable) continue
    var sectionLabel = t(item.sectionLabelKey)
    var subtitle = t(item.subtitleKey)
    if (!matchesQuery(item, sectionLabel, subtitle, query)) continue
    out.push({
      id: item.id,
      title: item.title,
      command: item.command,
      pluginScript: item.pluginScript,
      args: item.args,
      subtitle: subtitle,
      sectionLabel: sectionLabel,
      glyph: item.glyph,
      accent: item.accent,
      needsRoot: item.needsRoot,
      pauseOnExit: item.pauseOnExit,
      available: available
    })
  }
  return out
}

function moveGridIndex(currentIndex, dx, dy, count, columns) {
  if (count <= 0) return -1
  var cols = columns > 0 ? columns : GRID_COLUMNS
  var idx = currentIndex
  if (idx < 0 || idx >= count) return 0

  var next = idx
  if (dx !== 0) {
    next = Math.max(0, Math.min(count - 1, idx + dx))
  } else if (dy !== 0) {
    var target = idx + dy * cols
    if (target >= 0 && target < count) {
      next = target
    } else if (dy > 0) {
      var curRow = Math.floor(idx / cols)
      var lastRow = Math.floor((count - 1) / cols)
      if (curRow < lastRow) next = count - 1
    } else if (dy < 0) {
      var curRowUp = Math.floor(idx / cols)
      if (curRowUp > 0) next = 0
    }
  }
  return next
}

function commandPreview(item) {
  if (!item) return ""
  return item.needsRoot ? ("sudo " + item.command) : item.command
}
