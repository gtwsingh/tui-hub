# Omarchy TUI Hub (`gtwsingh.tui-hub`)

An Omarchy shell bar widget and keyboard-driven dropdown launcher for terminal user interface (TUI) apps installed on your system, adapted from [noctalia-tui-hub](https://github.com/gtwsingh/noctalia-tui-hub).

## Features

- **Bar widget** with selectable Nerd Font terminal glyphs (`terminal-box`, `terminal-prompt`, `command`) and optional installed-count label.
- **Two tabs** in an 8-column tile grid that follows the active Omarchy theme, RTL mirroring, and live translations:
  - **Installed** (opens by default): click a tile to launch it, or its bin icon to uninstall the package that provides it.
  - **Favorites**: middle-click an installed tile (or press `f`) to pin it to the front with an accent-colored border. Favorites keep the order you pin them in; middle-click again to unpin. Saved in `~/.local/state/omarchy/tui-hub-favorites.json`.
  - **Available**: everything in the catalog that isn't installed yet. Click a tile to install it.
- **Install and uninstall run in a terminal** (`scripts/pkg`), so pacman or your AUR helper (paru, yay or pikaur) shows the command and asks for confirmation and your sudo password before anything changes. Core system packages need you to type their name first.
- **Full keyboard & mouse navigation**: arrow keys / `hjkl`, `Enter` or `Space` to launch or install, `x` or `Delete` to uninstall, `f` to favorite, `u` to switch tabs, `/` to filter, `r` to rescan, `Tab` to switch adjacent bar panels, and `Esc` to close.
- **Native Passwordless Sudo control** in the header wired directly to `omarchy-sudo-passwordless`.
- **Smart terminal launching**:
  - Defaults to `omarchy-launch-tui` for Omarchy's configured terminal and styling, with overrides for `auto`, `alacritty`, `kitty`, `rio`, `foot`, `ghostty`, `wezterm`, `konsole`, or a `custom` command.
  - Wraps root-only TUIs (`iotop`, `powertop`) with `sudo` inside the terminal.
  - Holds the terminal window open on exit for one-shot tools (`cpufetch`) or non-zero exits.

## Built-in TUI Catalog

- **System Monitors**: `btop`, `bottom` (`btm`), `htop`, `atop`, `gtop`, `s-tui`, `iotop`, `powertop`, `nvtop`, `glances`, `below`, `bpftop`
- **System Info**: `cpufetch`, `fastfetch`, `usbtree`
- **Files & Storage**: `yazi`, `ranger`, `nnn`, `MC` (`mc`), `gdu`, `ncdu`, `tram` (`tram_btrfs`), `superfile` (`spf`), `lf`, `broot`, `termscp`, `tui-disk`
- **Network & Wi-Fi**: `rustnet`, `bandwhich`, `iftop`, `trippy` (`trip 1.1.1.1`), `nmtui`, `gazelle` (`gazelle-tui`), `impala`, `oryx`, `nethogs`, `termshark`, `tui-firewall`, `wg-tui`, `tsui`
- **Services & Logs**: `systemctl` (`systemctl-tui`), `tui-cron`, `lnav`, `lazyjournal`, `isd`, `tui-systemd`, `tui-logs`, `tui-secure`
- **Audio, Media & Bluetooth**: `wiremix`, `alsamixer`, `pulsemixer`, `ncpamixer`, `cava`, `rmpc`, `ncmpcpp`, `spotify` (`spotify_player`), `bluetui`
- **Packages**: `pacseek`, `gpk`, `plaza`, `pacui`, `tui-update`
- **Dev & Containers**: `lazygit`, `gitui`, `lazydocker`, `oxker`, `podman` (`podman-tui`), `k9s`
- **APIs, Databases & SSH**: `posting`, `lazysql`, `rainfrog`, `harlequin`, `sshs`, `lazyssh`, `tui-ssh`
- **Productivity**: `newsboat`, `aerc`, `calcure`, `glow`
- **Reference**: `tldr` (interactive fuzzy-search browser via `fzf` + `tealdeer`)
- **Workspace**: `zellij`, `tmux`

## Installation

```bash
omarchy plugin add https://github.com/gtwsingh/tui-hub --enable
```

To update later:

```bash
omarchy plugin update gtwsingh.tui-hub
```

## Configuration & IPC

```bash
# Show installed count next to the bar icon
omarchy bar set gtwsingh.tui-hub showCount true --json

# Change bar icon style (terminal-box, terminal-prompt, command)
omarchy bar set gtwsingh.tui-hub iconStyle terminal-prompt

# Toggle or rescan via IPC (can be bound to a Hyprland shortcut)
omarchy-shell gtwsingh.tui-hub toggle
omarchy-shell gtwsingh.tui-hub rescan
```

## Testing

```bash
omarchy plugin validate ~/.config/omarchy/plugins/gtwsingh.tui-hub
node ~/.config/omarchy/plugins/gtwsingh.tui-hub/tests/catalog.test.js
```
