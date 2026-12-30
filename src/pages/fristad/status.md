---
layout: ../../layouts/FristadLayout.astro
title: status
current: status
ask: "Are the builds healthy right now?"
---

# Status

Green means it works, not that it compiled. An image is only green when the
exact digest that would ship has booted, installed, upgraded, rolled back,
and rebased in automated tests.

## What gets checked

- **Desktop contract** — shell, bar, session, and core apps start and respond
- **E2E lifecycle** — boot, install, upgrade, rollback, rebase, every variant
- **Budgets** — image size, boot time, update delta, ratcheted
- **Supply chain** — cosign, SBOM, vulnerability scans, provenance
- **Freshness** — weekly drift checks against Omarchy, Hyprland, Quickshell,
  Arch news, and the CachyOS kernel
- **Package factory** — Gems rebuilds against Arch updates, stale alerts

## Where to look today

This page will render CI-generated JSON once publishing is on. Until then:

- [Fristad actions](https://github.com/HuntedRaven7/Fristad/actions)
- [Gems actions](https://github.com/HuntedRaven7/Gems/actions)
- [Open issues](https://github.com/HuntedRaven7/Fristad/issues) — lint and
  test drift warn and file issues instead of silently passing or blocking

> If something is broken, it should be visible here or in the tracker —
> never a surprise on your machine first.
