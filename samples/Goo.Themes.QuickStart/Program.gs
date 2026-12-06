package Goo.Themes.QuickStart

import Goo
import Goo.Themes

internal sealed class QuickStartCell : Cell {
  private var dark bool = false
  private var owner Window?

  internal func Attach(window Window) {
    owner = window
  }

  public override func Build() Blob -> Container{
    Padding: 24,
    Gap: 16,
    Children: []Blob{
      Container{
        Class: "card",
        Gap: 12,
        Children: []Blob{
          Text{ Content: "Goo Themes QuickStart", FontSize: 20, FontWeight: 600 },
          Text{ Class: "muted", Content: "Toggle between Bone and Ink with one property." },
          Row{
            Gap: 8,
            Children: []Blob{
              Button{
                Class: "primary",
                OnClick: () -> {
                  dark = !dark
                  if let w = owner {
                    w.ThemeMode = dark ? ThemeMode.Dark : ThemeMode.Light
                  }
                  Rebuild()
                },
                Children: []Blob{ Text(dark ? "Switch to Light" : "Switch to Dark") },
              },
              Theme.Scope(Themes.Emerald, () -> Button{
                Class: "primary",
                Children: []Blob{ Text("Emerald Subtree") },
              }),
            },
          },
        },
      },
    },
  }
}

func Main() {
  let root = QuickStartCell()
  let window = Window{
    Title: "Goo Themes QuickStart",
    Size: LayoutSize(480, 260),
    Theme: Themes.Default,
    ThemeTransition: Motion.Tween(220.0, Easing.EaseOut),
    Root: root,
  }
  root.Attach(window)
  Application.Run(window)
}
