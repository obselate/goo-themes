# Changelog

## 0.2.0 - 2026-12-29

- **Breaking change.** Removed `Themes.Paper`, `Themes.Nordic`, `Themes.Cyber` and `Themes.Emerald`. Replace references to these presets before upgrading.
- Added `Themes.Tactile`, `Themes.Minimal`, `Themes.EInk`, `Themes.Aqua` and `Themes.Aero` with light, dark and high-contrast variants.
- Added an interactive aspect-ratio preview to Showcase for the five new themes.
- Improved glass transparency, pressed and disabled label contrast, and texture spacing on resized panels.

## 0.1.1 - 2026-12-26

- Float the `Goo` dependency to `*` so builds, tests, and packages track the latest stable `Goo` release (`0.34.3`+).
- Compute Linux `Themes.WithGlass` alpha from primary text contrast so every preset stays visibly translucent.
- Add the `Goo.Themes.Showcase` sample app displaying all 15 presets and live `Light`/`Dark`, `Glass`, and `High Contrast` toggles.

## 0.1.0 - 2026-12-24

- Target `Goo 0.34.2` across `net10.0` and `net11.0` with a static `Goo.Themes.Themes` API for G#, C#, F#, and VB.NET.
- Bundle `Vend Sans` and `JetBrains Mono` variable fonts (SIL OFL 1.1) via `Theme.Fonts`.
- Include `Default`, `Bone`, `BoneGlass`, `Ink`, `InkGlass`, `GitHubDark`, `Fluent`, `FluentMica`, `FluentLight`, `FluentDark`, `Native`, `Paper`, `Nordic`, `Cyber`, `Emerald`, `WithGlass`, and `WithHighContrast`.
