# Goo Themes

Drop-in `Goo.Theme` palettes and bundled fonts for [Goo](https://github.com/obselate/goo) applications across G#, C#, F#, and VB.NET (`net10.0` and `net11.0`).

`Goo.Themes` depends only on `Goo` and has zero dependency on `Goo.Widgets`. Each theme configures inherited root styles, bundled `Vend Sans` and `JetBrains Mono` variable fonts, window chrome and backdrop options, primitive slots (`Button`, `TextEntry`, `TextEditor`, `Portal`), semantic `Classes`, and custom color and metric tokens.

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

## Build and Test

```sh
dotnet test Goo.Themes.slnx -c Release
```
