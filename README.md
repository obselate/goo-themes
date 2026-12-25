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

Included themes: `Default` (`Bone` light with `Ink` dark), `Bone`, `BoneGlass`, `Ink`, `InkGlass`, `GitHubDark`, `Fluent`, `FluentMica`, `FluentLight`, `FluentDark`, `Native`, `Paper`, `Nordic`, `Cyber`, and `Emerald`, plus `Themes.WithGlass(Theme)` and `Themes.WithHighContrast(Theme)`.

### Fixed dark and light themes

`Ink`, `InkGlass`, `GitHubDark`, and `FluentDark` are always dark. `Bone`, `BoneGlass`, and `FluentLight` are always light. The title bar and the window material follow `Window.ThemeMode`, not the theme, so set it to match:

```gs
let window = Window{
  Title: "Studio",
  Theme: Themes.Ink,
  ThemeMode: ThemeMode.Dark,
  Root: App{},
}
```

### Glass themes

`BoneGlass`, `InkGlass`, `FluentMica`, and `WithGlass` show the native window material: Mica on Windows and blur on macOS and Linux. Where the system has no such material, or the user turned transparency off, the window uses the opaque canvas color.

## Build and Test

```sh
dotnet test Goo.Themes.slnx -c Release
```
