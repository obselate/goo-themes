# Goo Themes

Drop-in `Goo.Theme` palettes and bundled fonts for [Goo](https://github.com/obselate/goo) applications across G#, C#, F#, and VB.NET (`net10.0` and `net11.0`).

`Goo.Themes` depends only on `Goo` and has zero dependency on `Goo.Widgets`. Each theme configures inherited root styles, bundled `Vend Sans` and `JetBrains Mono` variable fonts, the window backdrop, primitive slots (`Button`, `TextEntry`, `TextEditor`, `Portal`), semantic `Classes`, and custom color and metric tokens.

## Use

```gs
import Goo
import Goo.Themes

let window = Window{
  Title: "Studio",
  Theme: Themes.Default,
  Root: App{},
}
```

### Adaptive themes

`Themes.Default` pairs `Bone` in light mode with `Ink` in dark mode. These presets also adapt to `Window.ThemeMode`.

| Preset | Appearance |
| --- | --- |
| `Themes.Tactile` | Raised keys with animated presses and recessed fields |
| `Themes.Minimal` | Monochrome pill buttons and soft, borderless fields |
| `Themes.EInk` | Paper grain, serif text, ruled fields and instant ink inversion |
| `Themes.Aqua` | Pinstriped panels and glossy blue buttons |
| `Themes.Aero` | Translucent glass panels and split button gradients |
| `Themes.Fluent` | Windows 11 controls and surfaces |
| `Themes.FluentMica` | Fluent controls over a native window material |
| `Themes.Native` | Platform-specific colors and typography |

E-Ink grain and Aqua pinstripes keep the same spacing as a panel resizes. Goo clips each texture to the panel. Beyond 2560 × 1440 logical pixels, the base color shows through.

Use `Themes.WithHighContrast(theme)` to strengthen text, borders and focus outlines.

### Fixed dark and light themes

`Ink`, `InkGlass`, `GitHubDark`, and `FluentDark` are always dark. `Bone`, `BoneGlass`, and `FluentLight` are always light. Set `Window.ThemeMode` to match so the title bar and window material use the same mode.

```gs
let window = Window{
  Title: "Studio",
  Theme: Themes.Ink,
  ThemeMode: ThemeMode.Dark,
  Root: App{},
}
```

### Glass themes

`Aero` requests native blur. `BoneGlass`, `InkGlass`, `FluentMica`, and `Themes.WithGlass(theme)` request Mica on Windows and blur on macOS and Linux. The window uses an opaque fallback when the system cannot provide the material or transparency is disabled.

## Build and Test

```sh
dotnet test Goo.Themes.slnx -c Release
```
