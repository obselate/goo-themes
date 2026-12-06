# Goo Themes

Drop-in `Goo.Theme` palettes for [Goo](https://github.com/obselate/goo) desktop applications.

`Goo.Themes` references only `Goo` and has zero dependency on `Goo.Widgets`. Each theme sets root inherited styles, window chrome and backdrop properties, primitive slots (`Button`, `TextEntry`, `TextEditor`, `Portal`), semantic `Classes`, and custom color and metric tokens.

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

Included themes: `Default` (`Bone` light with `Ink` dark), `Bone`, `BoneGlass`, `Ink`, `InkGlass`, `GitHubDark`, `Fluent`, `FluentMica`, `FluentLight`, `FluentDark`, `Native`, `Paper`, `Nordic`, `Cyber`, and `Emerald`.

## Build

```sh
bash scripts/verify.sh
```
