---
title: images
ask: "Which Fristad images can I use?"
---

## One matrix, generated — not hand-maintained

Every Fristad image comes from a single variant matrix in the repo, so CI, the catalogue, and this page can never quietly disagree about what exists. Each variant ships two channels: **stable** (monthly, soaked) and **testing** (continuous).

| Image | What it's for | Kernel |
|---|---|---|
| `fristad` | The desktop, AMD/Intel graphics | stock Arch `linux` |
| `fristad-nvidia` | The desktop with NVIDIA drivers baked in | stock Arch `linux` |
| `fristad-gaming` | Steam, gamescope Gaming Mode, MangoHud, GameMode | CachyOS |
| `fristad-nvidia-gaming` | Gaming stack on NVIDIA | CachyOS |
| `fristad-server` | Headless, agent-driven: Docker, Dokploy-style panel, SSH key-only | stock Arch `linux` |
| `fristad-server-nvidia` | The server with GPU support | stock Arch `linux` |

Plus `ghcr.io/huntedraven7/common` — the shared layer that carries the dotfiles, Brewfiles, and user tooling into every image.

## How an image earns `stable`

- Built with composefs and a read-only sysroot, the bootcrew Arch bootc method
- Signed keylessly with cosign, with an SBOM and build provenance attached
- Green criteria are digest-bound: boot, install, upgrade, rollback, and rebase are tested end to end
- Size, boot-time, and update-delta budgets are ratchets — regressions block promotion
- Seven days of soak in testing before stable moves, unless a manual release overrides the soak (never the checks)

## Switching is a rebase, not a reinstall

```bash
bootc switch ghcr.io/huntedraven7/fristad-gaming:stable
```

Your home directory, brew packages, and mise tools come with you. The previous deployment stays available at boot until you prune it.

> Status: publishing is gated off until the first release call. The matrix and CI are in [Fristad#83](https://github.com/HuntedRaven7/Fristad/pull/83); the server image is planned in [#84](https://github.com/HuntedRaven7/Fristad/issues/84).
