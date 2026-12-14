# Omarchy TUI Hub (`gtwsingh.tui-hub`)

An Omarchy shell bar widget and keyboard-driven dropdown launcher for terminal user interface (TUI) apps installed on your system, adapted from [noctalia-tui-hub](https://github.com/gtwsingh/noctalia-tui-hub).

## Features

- **Bar widget** with selectable Nerd Font terminal glyphs (`terminal-box`, `terminal-prompt`, `command`) and optional installed-count label.
- **4-column tile grid panel** following the active Omarchy theme, animations, RTL mirroring, and live translations (`Commons.Translations`).
- **Full keyboard & mouse navigation**: arrow keys / `hjkl`, `Enter` or `Space` to launch, `/` to filter, `u` to toggle unavailable TUIs, `r` to rescan, `Tab` to switch adjacent bar panels, and `Esc` to close.
- **Native Passwordless Sudo control** in the header wired directly to `omarchy-sudo-passwordless`.
- **Smart terminal launching**:
  - Defaults to `omarchy-launch-tui` for Omarchy's configured terminal and styling, with overrides for `auto`, `alacritty`, `kitty`, `rio`, `foot`, `ghostty`, `wezterm`, `konsole`, or a `custom` command.
  - Wraps root-only TUIs (`iotop`, `powertop`) with `sudo` inside the terminal.
  - Holds the terminal window open on exit for one-shot tools (`cpufetch`) or non-zero exits.

## Built-in TUI Catalog

- **System Monitors**: `btop`, `bottom` (`btm`), `htop`, `atop`, `gtop`, `s-tui`, `iotop`, `powertop`
- **System Info**: `cpufetch`
- **File Managers**: `yazi`, `ranger`, `nnn`, `MC` (`mc`)
- **Services**: `systemctl` (`systemctl-tui`)
- **Audio & Bluetooth**: `wiremix`, `bluetui`
- **Packages**: `pacseek`, `gpk`, `plaza`
- **Reference**: `tldr` (interactive `fzf` + `tealdeer` cheat-sheet browser)
- **Workspace**: `zellij`

## Installation

```bash
omarchy plugin add https://github.com/gtwsingh/omarchy-tui-hub --enable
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

# Show unavailable catalog TUIs dimmed by default
omarchy bar set gtwsingh.tui-hub showUnavailable true --json

# Toggle or rescan via IPC (can be bound to a Hyprland shortcut)
omarchy-shell gtwsingh.tui-hub toggle
omarchy-shell gtwsingh.tui-hub rescan
```

## Testing

```bash
omarchy plugin validate ~/.config/omarchy/plugins/gtwsingh.tui-hub
node ~/.config/omarchy/plugins/gtwsingh.tui-hub/tests/catalog.test.js
```
