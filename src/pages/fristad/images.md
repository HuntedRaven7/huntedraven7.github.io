---
layout: ../../layouts/FristadLayout.astro
title: images
current: images
ask: "Which Fristad images can I use?"
---

# Images

Every image comes from one variant matrix in the repo, so CI, the catalogue,
and this page can't quietly disagree. Each variant ships **stable**
(monthly, soaked) and **testing** (continuous).

| Image | What it's for | Kernel |
|---|---|---|
| `fristad` | The desktop, AMD/Intel graphics | stock Arch `linux` |
| `fristad-nvidia` | The desktop with NVIDIA drivers | stock Arch `linux` |
| `fristad-gaming` | Steam, gamescope Gaming Mode, MangoHud, GameMode | CachyOS |
| `fristad-nvidia-gaming` | Gaming stack on NVIDIA | CachyOS |
| `fristad-server` | Headless, agent-driven: Docker, Dokploy-style panel, SSH key-only | stock Arch `linux` |
| `fristad-server-nvidia` | The server with GPU support | stock Arch `linux` |

Plus `ghcr.io/huntedraven7/common` — the shared layer carrying dotfiles,
Brewfiles, and user tooling into every image. Desktop images consume it at
build time; it never lands on your machine as a separate thing.

## How an image earns `stable`

- Composefs with a read-only sysroot, the bootcrew Arch bootc method
- Signed keylessly with cosign; SBOM and provenance attached
- Green is digest-bound: boot, install, upgrade, rollback, and rebase
  tested end to end
- Size, boot-time, and update-delta budgets ratchet — regressions block
- Seven days of soak in testing; a manual release can waive the soak,
  never the checks

## Switching is a rebase

```bash
bootc switch ghcr.io/huntedraven7/fristad-gaming:stable
```

Home, brew packages, and mise tools come with you. The previous deployment
stays at boot until you prune it.

> Status: publishing is gated off until the first release call. Matrix and
> CI are in [Fristad#83](https://github.com/HuntedRaven7/Fristad/pull/83);
> the server image is planned in
> [#84](https://github.com/HuntedRaven7/Fristad/issues/84).
