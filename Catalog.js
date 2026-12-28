.pragma library

var GRID_COLUMNS = 8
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
        pauseOnExit: false,
        source: "repo",
        pkg: "btop"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "bottom"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "htop"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "atop"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "gtop"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "s-tui"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "iotop"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "powertop"
      },
      {
        id: "nvtop",
        title: "nvtop",
        command: "nvtop",
        args: [],
        subtitleKey: "tui.nvtop",
        glyph: "󰢮",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "nvtop"
      },
      {
        id: "glances",
        title: "glances",
        command: "glances",
        args: [],
        subtitleKey: "tui.glances",
        glyph: "󰛐",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "glances"
      },
      {
        id: "below",
        title: "below",
        command: "below",
        args: [],
        subtitleKey: "tui.below",
        glyph: "󰺓",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "aur",
        pkg: "below"
      },
      {
        id: "bpftop",
        title: "bpftop",
        command: "bpftop",
        args: [],
        subtitleKey: "tui.bpftop",
        glyph: "󰈸",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "bpftop"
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
        pauseOnExit: true,
        source: "repo",
        pkg: "cpufetch"
      },
      {
        id: "fastfetch",
        title: "fastfetch",
        command: "fastfetch",
        args: [],
        subtitleKey: "tui.fastfetch",
        glyph: "󰨇",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: true,
        source: "repo",
        pkg: "fastfetch"
      },
      {
        id: "usbtree",
        title: "usbtree",
        command: "usbtree",
        args: [],
        subtitleKey: "tui.usbtree",
        glyph: "󰕓",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "usbtree"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "yazi"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "ranger"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "nnn"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "mc"
      },
      {
        id: "gdu",
        title: "gdu",
        command: "gdu",
        args: [],
        subtitleKey: "tui.gdu",
        glyph: "󰞯",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "gdu"
      },
      {
        id: "ncdu",
        title: "ncdu",
        command: "ncdu",
        args: [],
        subtitleKey: "tui.ncdu",
        glyph: "󰄨",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "ncdu"
      },
      {
        id: "tram_btrfs",
        title: "tram",
        command: "tram_btrfs",
        args: [],
        subtitleKey: "tui.tram_btrfs",
        glyph: "󰋚",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "aur",
        pkg: "tram_btrfs"
      },
      {
        id: "superfile",
        title: "superfile",
        command: "spf",
        args: [],
        subtitleKey: "tui.superfile",
        glyph: "󰚝",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "superfile"
      },
      {
        id: "lf",
        title: "lf",
        command: "lf",
        args: [],
        subtitleKey: "tui.lf",
        glyph: "󰥨",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "lf"
      },
      {
        id: "broot",
        title: "broot",
        command: "broot",
        args: [],
        subtitleKey: "tui.broot",
        glyph: "󰙅",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "broot"
      },
      {
        id: "termscp",
        title: "termscp",
        command: "termscp",
        args: [],
        subtitleKey: "tui.termscp",
        glyph: "󰅧",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "termscp"
      },
      {
        id: "tui-disk",
        title: "tui-disk",
        command: "tui-disk",
        args: [],
        subtitleKey: "tui.tui-disk",
        glyph: "󰋊",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-disk"
      }
    ]
  },
  {
    id: "network",
    labelKey: "section.network",
    items: [
      {
        id: "rustnet",
        title: "rustnet",
        command: "rustnet",
        args: [],
        subtitleKey: "tui.rustnet",
        glyph: "󰐷",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "rustnet"
      },
      {
        id: "bandwhich",
        title: "bandwhich",
        command: "bandwhich",
        args: [],
        subtitleKey: "tui.bandwhich",
        glyph: "󰄧",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "bandwhich"
      },
      {
        id: "iftop",
        title: "iftop",
        command: "iftop",
        args: [],
        subtitleKey: "tui.iftop",
        glyph: "󰌗",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "iftop"
      },
      {
        id: "trippy",
        title: "trippy",
        command: "trip",
        args: ["1.1.1.1"],
        subtitleKey: "tui.trippy",
        glyph: "󰑪",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "trippy"
      },
      {
        id: "nmtui",
        title: "nmtui",
        command: "nmtui",
        args: [],
        subtitleKey: "tui.nmtui",
        glyph: "󰀃",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "networkmanager"
      },
      {
        id: "gazelle",
        title: "gazelle",
        command: "gazelle",
        args: [],
        subtitleKey: "tui.gazelle",
        glyph: "󰖩",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "gazelle-tui"
      },
      {
        id: "impala",
        title: "impala",
        command: "impala",
        args: [],
        subtitleKey: "tui.impala",
        glyph: "󰤨",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "impala"
      },
      {
        id: "oryx",
        title: "oryx",
        command: "oryx",
        args: [],
        subtitleKey: "tui.oryx",
        glyph: "󰀂",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "oryx"
      },
      {
        id: "nethogs",
        title: "nethogs",
        command: "nethogs",
        args: [],
        subtitleKey: "tui.nethogs",
        glyph: "󰓅",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "repo",
        pkg: "nethogs"
      },
      {
        id: "termshark",
        title: "termshark",
        command: "termshark",
        args: [],
        subtitleKey: "tui.termshark",
        glyph: "󰖟",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "termshark"
      },
      {
        id: "tui-firewall",
        title: "firewall",
        command: "tui-firewall",
        args: [],
        subtitleKey: "tui.tui-firewall",
        glyph: "󱨑",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-firewall"
      },
      {
        id: "wg-tui",
        title: "wg-tui",
        command: "wg-tui",
        args: [],
        subtitleKey: "tui.wg-tui",
        glyph: "󰖂",
        accent: "urgent",
        needsRoot: true,
        pauseOnExit: false,
        source: "aur",
        pkg: "wg-tui-git"
      },
      {
        id: "tsui",
        title: "tsui",
        command: "tsui",
        args: [],
        subtitleKey: "tui.tsui",
        glyph: "󰴽",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tsui"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "systemctl-tui"
      },
      {
        id: "tui-cron",
        title: "tui-cron",
        command: "tui-cron",
        args: [],
        subtitleKey: "tui.tui-cron",
        glyph: "󰅐",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-cron"
      },
      {
        id: "lnav",
        title: "lnav",
        command: "lnav",
        args: [],
        subtitleKey: "tui.lnav",
        glyph: "󰈙",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "lnav"
      },
      {
        id: "lazyjournal",
        title: "lazyjournal",
        command: "lazyjournal",
        args: [],
        subtitleKey: "tui.lazyjournal",
        glyph: "󰱼",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "lazyjournal"
      },
      {
        id: "isd",
        title: "isd",
        command: "isd",
        args: [],
        subtitleKey: "tui.isd",
        glyph: "󰉹",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "isd"
      },
      {
        id: "tui-systemd",
        title: "tui-systemd",
        command: "tui-systemd",
        args: [],
        subtitleKey: "tui.tui-systemd",
        glyph: "󰒍",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-systemd"
      },
      {
        id: "tui-logs",
        title: "tui-logs",
        command: "tui-logs",
        args: [],
        subtitleKey: "tui.tui-logs",
        glyph: "󰈮",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-logs"
      },
      {
        id: "tui-secure",
        title: "tui-secure",
        command: "tui-secure",
        args: [],
        subtitleKey: "tui.tui-secure",
        glyph: "󰕥",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-secure"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "wiremix"
      },
      {
        id: "alsamixer",
        title: "alsamixer",
        command: "alsamixer",
        args: [],
        subtitleKey: "tui.alsamixer",
        glyph: "󰘮",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "alsa-utils"
      },
      {
        id: "pulsemixer",
        title: "pulsemixer",
        command: "pulsemixer",
        args: [],
        subtitleKey: "tui.pulsemixer",
        glyph: "󰙪",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "pulsemixer"
      },
      {
        id: "ncpamixer",
        title: "ncpamixer",
        command: "ncpamixer",
        args: [],
        subtitleKey: "tui.ncpamixer",
        glyph: "󰖀",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "ncpamixer"
      },
      {
        id: "cava",
        title: "cava",
        command: "cava",
        args: [],
        subtitleKey: "tui.cava",
        glyph: "󱑽",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "cava"
      },
      {
        id: "rmpc",
        title: "rmpc",
        command: "rmpc",
        args: [],
        subtitleKey: "tui.rmpc",
        glyph: "󰝚",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "rmpc"
      },
      {
        id: "ncmpcpp",
        title: "ncmpcpp",
        command: "ncmpcpp",
        args: [],
        subtitleKey: "tui.ncmpcpp",
        glyph: "󰋋",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "ncmpcpp"
      },
      {
        id: "spotify_player",
        title: "spotify",
        command: "spotify_player",
        args: [],
        subtitleKey: "tui.spotify_player",
        glyph: "󰓇",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "spotify-player"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "bluetui"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "pacseek"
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
        pauseOnExit: false,
        source: "aur",
        pkg: "gpk-bin"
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
        pauseOnExit: false,
        source: "aur",
        pkg: "plaza"
      },
      {
        id: "pacui",
        title: "pacui",
        command: "pacui",
        args: [],
        subtitleKey: "tui.pacui",
        glyph: "󰏗",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "pacui-git"
      },
      {
        id: "tui-update",
        title: "tui-update",
        command: "tui-update",
        args: [],
        subtitleKey: "tui.tui-update",
        glyph: "󰁟",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-update"
      }
    ]
  },
  {
    id: "dev",
    labelKey: "section.dev",
    items: [
      {
        id: "lazygit",
        title: "lazygit",
        command: "lazygit",
        args: [],
        subtitleKey: "tui.lazygit",
        glyph: "󰘬",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "lazygit"
      },
      {
        id: "gitui",
        title: "gitui",
        command: "gitui",
        args: [],
        subtitleKey: "tui.gitui",
        glyph: "󰘭",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "gitui"
      },
      {
        id: "lazydocker",
        title: "lazydocker",
        command: "lazydocker",
        args: [],
        subtitleKey: "tui.lazydocker",
        glyph: "󰡨",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "lazydocker"
      },
      {
        id: "oxker",
        title: "oxker",
        command: "oxker",
        args: [],
        subtitleKey: "tui.oxker",
        glyph: "󰆧",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "oxker"
      },
      {
        id: "podman-tui",
        title: "podman",
        command: "podman-tui",
        args: [],
        subtitleKey: "tui.podman-tui",
        glyph: "󰆦",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "podman-tui"
      },
      {
        id: "k9s",
        title: "k9s",
        command: "k9s",
        args: [],
        subtitleKey: "tui.k9s",
        glyph: "󱃾",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "k9s"
      }
    ]
  },
  {
    id: "devtools",
    labelKey: "section.devtools",
    items: [
      {
        id: "posting",
        title: "posting",
        command: "posting",
        args: [],
        subtitleKey: "tui.posting",
        glyph: "󱂛",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "posting"
      },
      {
        id: "lazysql",
        title: "lazysql",
        command: "lazysql",
        args: [],
        subtitleKey: "tui.lazysql",
        glyph: "󰆼",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "lazysql"
      },
      {
        id: "rainfrog",
        title: "rainfrog",
        command: "rainfrog",
        args: [],
        subtitleKey: "tui.rainfrog",
        glyph: "󰓱",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "rainfrog"
      },
      {
        id: "harlequin",
        title: "harlequin",
        command: "harlequin",
        args: [],
        subtitleKey: "tui.harlequin",
        glyph: "󰡦",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "harlequin"
      },
      {
        id: "sshs",
        title: "sshs",
        command: "sshs",
        args: [],
        subtitleKey: "tui.sshs",
        glyph: "󰢩",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "sshs"
      },
      {
        id: "lazyssh",
        title: "lazyssh",
        command: "lazyssh",
        args: [],
        subtitleKey: "tui.lazyssh",
        glyph: "󱘖",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "lazyssh"
      },
      {
        id: "tui-ssh",
        title: "tui-ssh",
        command: "tui-ssh",
        args: [],
        subtitleKey: "tui.tui-ssh",
        glyph: "󰌾",
        accent: "warning",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "tui-ssh"
      }
    ]
  },
  {
    id: "productivity",
    labelKey: "section.productivity",
    items: [
      {
        id: "newsboat",
        title: "newsboat",
        command: "newsboat",
        args: [],
        subtitleKey: "tui.newsboat",
        glyph: "󰑫",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "newsboat"
      },
      {
        id: "aerc",
        title: "aerc",
        command: "aerc",
        args: [],
        subtitleKey: "tui.aerc",
        glyph: "󰇮",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "aerc"
      },
      {
        id: "calcure",
        title: "calcure",
        command: "calcure",
        args: [],
        subtitleKey: "tui.calcure",
        glyph: "󰃭",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "aur",
        pkg: "calcure"
      },
      {
        id: "glow",
        title: "glow",
        command: "glow",
        args: [],
        subtitleKey: "tui.glow",
        glyph: "󰍔",
        accent: "foreground",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "glow"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "tealdeer"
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
        pauseOnExit: false,
        source: "repo",
        pkg: "zellij"
      },
      {
        id: "tmux",
        title: "tmux",
        command: "tmux",
        args: [],
        subtitleKey: "tui.tmux",
        glyph: "󰕰",
        accent: "accent",
        needsRoot: false,
        pauseOnExit: false,
        source: "repo",
        pkg: "tmux"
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
        source: item.source || "",
        pkg: item.pkg || "",
        sectionId: section.id,
        sectionLabelKey: section.labelKey
      })
    }
  }
  return out
}

var ALL_ITEMS = allItems()

// "id:command" pairs handed to scripts/scan, so the catalog has one home.
function scanEntries() {
  return ALL_ITEMS.map(function(item) { return item.id + ":" + item.command })
}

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

// tab: "installed" lists what is on this system, "available" what is not.
function filterItems(availableMap, scanReady, tab, query, translateFn) {
  if (!scanReady) return []
  var t = typeof translateFn === "function" ? translateFn : function(k) { return k }
  var out = []
  for (var i = 0; i < ALL_ITEMS.length; i++) {
    var item = ALL_ITEMS[i]
    var available = !!availableMap && availableMap[item.id] === true
    if (available !== (tab !== "available")) continue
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
      source: item.source,
      pkg: item.pkg,
      available: available
    })
  }
  return out
}

// Favorite ids as saved: known catalog ids only, no repeats, in pinned order.
function parseFavorites(raw) {
  var parsed
  try {
    parsed = JSON.parse(String(raw || ""))
  } catch (e) {
    return []
  }
  if (!Array.isArray(parsed)) return []
  return ALL_ITEMS.map(function(item) { return item.id })
    .filter(function(id) { return parsed.indexOf(id) !== -1 })
    .sort(function(a, b) { return parsed.indexOf(a) - parsed.indexOf(b) })
}

// Pins an id after the existing favorites, or unpins it.
function toggleFavorite(favorites, id) {
  return favorites.indexOf(id) !== -1
    ? favorites.filter(function(other) { return other !== id })
    : favorites.concat([id])
}

// Favorites first, in pinned order, then the rest in catalog order.
function favoritesFirst(items, favorites) {
  var pinned = []
  for (var i = 0; i < favorites.length; i++) {
    for (var j = 0; j < items.length; j++) {
      if (items[j].id === favorites[i]) pinned.push(items[j])
    }
  }
  return pinned.concat(items.filter(function(item) { return favorites.indexOf(item.id) === -1 }))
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
  var parts = [item.command].concat(item.args || [])
  if (item.needsRoot) parts.unshift("sudo")
  return parts.join(" ")
}

function packageLabel(item) {
  if (!item) return ""
  return (item.source === "aur" ? "AUR" : "pacman") + " \u00B7 " + item.pkg
}
