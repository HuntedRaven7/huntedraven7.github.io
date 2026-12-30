---
title: home
---

## A desktop that respects your day

Fristad is an Arch-based desktop built around a simple promise: **eyes on work instead of the config that breaks every 5 seconds**. A Hyprland desktop with a reworked shell, sensible defaults, and an update story that does not turn Tuesday morning into a rescue mission.

It ships two ways, from the same sources:

- **Mutable track** — plain Arch with pacman, set up by a curl-bootstrapped TUI. Tinker freely; it's your machine.
- **Bootc track** — versioned, signed images. Updates arrive as whole deployments, and the previous one is still there at boot if anything goes wrong.

## What's in the box

- **Hyprland + a reworked bar** — workspaces, clock and calendar, tray, network, audio, battery, notifications, and opt-in extras (weather, media, GitHub watch, Tailscale/NetBird panels, and more) as toggles, not plugins.
- **No settings app, ever** — `ujust` recipes in the terminal and the same recipes in the main menu. One source of truth, two ways in.
- **Brew for the user, pacman for the system** — your tools live in Homebrew and mise, so they survive rebases and never fight the base image.
- **Freshness automation** — upstream drift is tracked weekly, packages rebuild against Arch updates, and stable only moves after green checks and a soak.

## Pick your variant

Desktop, NVIDIA, gaming (CachyOS kernel, Steam, gamescope), and an agent-driven server image are all part of the same matrix — see [images](../images/) for the catalogue and [why](../why/) for the thinking behind it.

> Fristad is pre-v1 and built in the open. The bootc images are not published yet; follow along on [GitHub](https://github.com/HuntedRaven7/Fristad).
