---
layout: ../../layouts/FristadLayout.astro
title: faq
current: faq
ask: "I have a few questions."
---

# FAQ

## Is Fristad just Omarchy with a new name?

No. It's a hardfork of Omarchy and credits that openly, but it's an
independent project — not affiliated with DHH or the Omacom Foundation. The
update model, scope, package factory, and roadmap are decided here. See
[why](../why/).

## Mutable or bootc?

**Bootc** if you want updates that can't half-break your system and rollback
at boot. **Mutable** if you want a classic Arch system you fully control.
Same sources either way; switching later is a rebase, not a reinstall.

## How do updates work?

One path: `ujust update`, driving uupd across the system image, Flatpaks,
and brew. Raw pacman still works on the mutable track — it just warns. A new
image shows as a badge in the menu; the bar stays quiet.

## Where do my tools and apps live?

Brew for the user, pacman for the system. CLI tools in Homebrew (opt-in
Brewfile bundles via `ujust`), dev toolchains in mise, GUI apps in Flatpak
(Flathub plus FlatPark). That separation makes rebasing boring, in the good
way.

## Gaming and servers?

First-class variants: gaming images carry Steam from the Arch repos,
gamescope Gaming Mode, MangoHud, and GameMode on a CachyOS kernel. The
server image is headless and agent-driven — Docker, a Dokploy-style panel,
SSH key-only with Tailscale/NetBird options, agents in containers on cloud
models.

## Ready to daily-drive?

Not yet — pre-v1, publishing gated, setup endpoint not live. It's built in
the open; watch the [issues](https://github.com/HuntedRaven7/Fristad/issues)
and jump in when the first stable lands. Want this desktop today? Omarchy
is right there and it's great.
