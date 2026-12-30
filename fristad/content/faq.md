---
title: faq
ask: "I have a few questions."
---

## Is Fristad just Omarchy with a new name?

No. It started as a hardfork of Omarchy and credits that openly, but it's an independent project — not affiliated with DHH or the Omacom Foundation. The update model (dual mutable/bootc tracks), the scope (no oma- apps, no plugin system, no manual, no settings app), the package factory, and the roadmap are all decided here. The full story is on the [why](../why/) page.

## Mutable or bootc — which track should I pick?

Pick **bootc** if you want updates that can't half-break your system and rollback at the boot menu. Pick **mutable** if you want a classic Arch system you fully control, with Fristad as the desktop and defaults on top. Both are built from the same sources, and switching later is a rebase, not a reinstall.

## How do updates work?

One path: `ujust update`, which drives uupd across the system image, Flatpaks, and brew. Raw pacman still works on the mutable track — it just warns, because bypassing the update path is how systems drift. When a new stable or testing image is ready, the menu shows a badge; the bar stays quiet.

## Where do my own tools and apps live?

Brew is for the user, pacman is for the system. CLI tools go in Homebrew (with opt-in Brewfile bundles via `ujust`), dev toolchains in mise, GUI apps in Flatpak (Flathub plus FlatPark). That separation is what makes rebasing between variants boring — in the good way.

## What about gaming and servers?

They're first-class variants, not afterthoughts: gaming images carry Steam from the Arch repos, gamescope Gaming Mode, MangoHud, and GameMode on a CachyOS kernel. The server image is headless and agent-driven — Docker, a Dokploy-style panel, SSH key-only with Tailscale/NetBird options, and agents running in containers with cloud models.

## Is it ready to daily-drive?

Not yet — Fristad is pre-v1, publishing is gated, and the setup endpoint isn't live. It's built in the open, so you can watch the [issues](https://github.com/HuntedRaven7/Fristad/issues) and jump in when the first stable lands. If you want this desktop today, Omarchy is right there and it's great.
