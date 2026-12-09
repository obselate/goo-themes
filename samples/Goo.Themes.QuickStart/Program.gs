package Goo.Themes.QuickStart

import Goo
import Goo.Themes

internal sealed class QuickStartCell : Cell {
  private var dark bool = false
  private var presetIndex int32 = 0

  private func currentPresetName() string -> switch presetIndex {
    case 0: "Default"
    case 1: "Fluent"
    case 2: "Paper"
    case 3: "Nordic"
    case 4: "Cyber"
    default: "Emerald"
  }

  private func currentPresetTheme() Theme -> switch presetIndex {
    case 0: Themes.Default
    case 1: Themes.Fluent
    case 2: Themes.Paper
    case 3: Themes.Nordic
    case 4: Themes.Cyber
    default: Themes.Emerald
  }

  protected override func Build() Blob {
    let window = Host
    return Container{
      Padding: 24.0,
      Gap: 16.0,
      Container{
        Class: "card",
        Gap: 12.0,
        Text{ Content: "Goo Themes QuickStart", FontSize: 20.0, FontWeight: 600 },
        Text{ Class: "muted", Content: "Active preset: ${currentPresetName()} (${dark ? "Dark" : "Light"})" },
        Text{ Class: "code", Content: "Theme: Themes.${currentPresetName()}" },
        Row{
          Gap: 8.0,
          Button{
            Class: "primary",
            OnClick: () -> {
              dark = !dark
              window.ThemeMode = dark ? ThemeMode.Dark : ThemeMode.Light
              Rebuild()
            },
            Text(dark ? "Switch to Light" : "Switch to Dark"),
          },
          Button{
            OnClick: () -> {
              presetIndex = (presetIndex + 1) % 6
              window.Theme = currentPresetTheme()
              Rebuild()
            },
            Text("Next Theme"),
          },
          Theme.Scope(Themes.Emerald, () -> Button{
            Class: "primary",
            Text("Emerald Subtree"),
          }),
        },
      },
    }
  }
}

func Main() {
  let window = Window{
    Title: "Goo Themes QuickStart",
    Size: LayoutSize(520.0, 280.0),
    Theme: Themes.Default,
    ThemeTransition: Motion.Tween(220.0, Easing.EaseOut),
    Root: QuickStartCell(),
  }
  Application.Run(window)
}
