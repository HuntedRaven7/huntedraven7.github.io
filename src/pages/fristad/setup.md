---
layout: ../../layouts/FristadLayout.astro
title: setup
current: setup
ask: "How do I install Fristad?"
---

# Setup

No ISO. You install a small Arch base with `archinstall`, then one curl
command hands over to a Go Bubble Tea setup TUI — choices first, then
install, then done.

```bash
curl -fsSL https://edward.tarxz.zip/fristad/install | bash
```

The bootstrapper downloads a signed binary and verifies its checksum before
running anything. The wizard is idempotent and resumable: interrupt it, run
it again, and it picks up where it left off.

## Step 1 — the archinstall base

| Choice | Setting |
|---|---|
| Filesystem | btrfs, with Snapper snapshots |
| Encryption | LUKS recommended (TPM2 unlock + recovery key in setup) |
| Bootloader | systemd-boot with unified kernel images |
| Profile | minimal — no desktop, Fristad brings its own |
| Network | NetworkManager |
| User | one admin user |

## Step 2 — pick a track

- **Mutable** — the desktop installed onto your Arch system with packages
  from [Gems](https://github.com/HuntedRaven7/Gems), Fristad's package
  factory. Full control, classic Arch responsibility.
- **Bootc** — the system becomes a signed image deployment. Updates are
  whole new deployments; rollback is a boot menu entry.

Already on bootc? Rebase straight onto Fristad:

```bash
bootc switch ghcr.io/huntedraven7/fristad:stable
```

## Step 3 — make it yours

The same wizard covers editor, browser (Chrome from Flatpak by default),
shell, and opt-in bundles. After that, changes go through `ujust` recipes —
the same ones appear in the main menu.

> Status: specified and in development; the signed installer endpoint is not
> live yet. Track progress in
> [Fristad#57](https://github.com/HuntedRaven7/Fristad/issues/57).
