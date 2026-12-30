---
title: setup
ask: "How do I install Fristad?"
---

## No ISO. A script and a TUI.

Fristad deliberately has no installer ISO to download, write to a stick, and discover is three versions old. You install a small, documented Arch base with `archinstall`, then one curl command hands over to a Go Bubble Tea setup TUI that does the rest — choices first, then install, then done.

```bash
curl -fsSL https://edward.tarxz.zip/fristad/install | bash
```

The bootstrapper downloads a **signed binary and verifies its checksum** before running anything. The wizard is idempotent and resumable: interrupt it, run it again, and it picks up from its state file instead of starting over or half-applying twice.

## Step 1 — the archinstall base

Run `archinstall` from the Arch ISO and pick the documented base set:

| Choice | Setting |
|---|---|
| Filesystem | btrfs, with Snapper snapshots |
| Encryption | LUKS recommended (TPM2 unlock + recovery key offered in setup) |
| Bootloader | systemd-boot with unified kernel images |
| Profile | minimal — no desktop, Fristad brings its own |
| Network | NetworkManager |
| User | one admin user; multi-user is not broken, just not the focus |

## Step 2 — pick a track

The TUI asks which Fristad you want, because the answer changes how updates work:

- **Mutable** — the desktop is installed onto your Arch system with pacman packages from [Gems](https://github.com/HuntedRaven7/Gems), Fristad's own package factory. Full control, classic Arch responsibility.
- **Bootc** — the system becomes a signed image deployment. Updates are whole new deployments; rollback is a boot menu entry.

Already running a bootc system? Rebase straight onto Fristad:

```bash
bootc switch ghcr.io/huntedraven7/fristad:stable
```

## Step 3 — make it yours

The same wizard covers what used to be a first-boot setup: editor, browser (Chrome from Flatpak by default), shell, and the opt-in bundles. After that, day-to-day changes go through `ujust` recipes — the same recipes appear in the main menu, so anything you can do in the terminal you can also click.

> Status: the setup flow is specified and in development; the signed installer endpoint is not live yet. Track progress in [Fristad#57](https://github.com/HuntedRaven7/Fristad/issues/57).
