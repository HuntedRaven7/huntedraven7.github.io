---
title: changelog
ask: "What changed recently?"
---

## Releases, not vibes

Fristad versions by calendar: **stable is monthly (CalVer)**, testing is continuous. Every stable promotion comes with a changelog generated from the actual commits and package changes that went into the image — not hand-written marketing copy that drifts from what shipped.

## What a changelog entry covers

- Desktop and shell changes, including anything cherry-picked from upstream Omarchy (with credit)
- Kernel, driver, and core package movements
- New or changed `ujust` recipes and menu entries
- Known issues carried into the release, and what to do about them
- The exact image digests promoted, so a changelog entry can be tied to the bits on your machine

## Until the first stable

There is no stable release yet, so there is no changelog to fake. The honest version of "what changed recently" is the commit and issue history:

- [Fristad commits](https://github.com/HuntedRaven7/Fristad/commits) and [pull requests](https://github.com/HuntedRaven7/Fristad/pulls)
- [Releases](https://github.com/HuntedRaven7/Fristad/releases) — where generated changelogs will land
- [Gems](https://github.com/HuntedRaven7/Gems) — package-level changes

When the first stable is promoted, this page will pull from those releases automatically at build time.
