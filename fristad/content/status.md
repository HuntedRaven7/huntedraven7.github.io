---
title: status
ask: "Are the builds healthy right now?"
---

## Green means it works — not that it compiled

Fristad's status model comes from a simple rule: an image is only "green" when the exact digest that would ship has booted, installed, upgraded, rolled back, and rebased in automated tests. A successful build with untested behaviour is not green; it's just built.

## What gets checked

- **Desktop contract** — the shell, bar, session, and core apps actually start and respond
- **E2E lifecycle** — boot, install, upgrade, rollback, rebase, for every variant in the matrix
- **Budgets** — image size, boot time, and update delta tracked as ratchets that block on regression
- **Supply chain** — cosign signatures, SBOMs, vulnerability scans, and provenance on every publish
- **Freshness** — weekly drift checks against Omarchy, Hyprland, Quickshell, Arch news, and the CachyOS kernel, so falling behind is a visible event, not a slow surprise
- **Package factory** — Gems rebuilds against Arch updates, with stale-package alerts when something stops moving

## Where to look today

This page will render CI-generated JSON — build health, last promotion, soak state, and mirror health — once publishing is switched on. Until then, the live sources are:

- [Fristad actions](https://github.com/HuntedRaven7/Fristad/actions) — image and site CI
- [Gems actions](https://github.com/HuntedRaven7/Gems/actions) — package builds
- [Open issues](https://github.com/HuntedRaven7/Fristad/issues) — known problems are tracked in the open, including lint and test drift, which warn and file issues instead of silently blocking or silently passing

> If something is broken, it should be visible here or in the tracker — never a surprise on your machine first.
