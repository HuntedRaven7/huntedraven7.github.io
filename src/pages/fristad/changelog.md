---
layout: ../../layouts/FristadLayout.astro
title: changelog
current: changelog
ask: "What changed recently?"
---

# Changelog

Stable is monthly (CalVer), testing is continuous. Every stable promotion
gets a changelog generated from the actual commits and package changes in
the image — including the exact digests promoted, so an entry can be tied
to the bits on your machine.

There is no stable release yet, so there is no changelog to fake. The honest
version of "what changed recently":

- [Fristad commits](https://github.com/HuntedRaven7/Fristad/commits) and
  [pull requests](https://github.com/HuntedRaven7/Fristad/pulls)
- [Releases](https://github.com/HuntedRaven7/Fristad/releases) — where
  generated changelogs will land
- [Gems](https://github.com/HuntedRaven7/Gems) — package-level changes

When the first stable is promoted, this page will pull from those releases
at build time.
