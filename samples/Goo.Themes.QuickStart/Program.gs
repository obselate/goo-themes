package Goo.Themes.QuickStart

import Goo
import Goo.Themes
import System

internal sealed class QuickStartCell : Cell {
    private var dark bool = false
    private var fluent bool = false

    protected override func Build() Blob {
        let window = Host
        let name = fluent ? "Fluent": "Default"
        return Container{
            Padding: 24.0,
            Gap: 16.0,
            Container{
                Class: "card",
                Gap: 12.0,
                Text{Content: "Goo Themes QuickStart", FontSize: 20.0, FontWeight: 600},
                Text{Class: "muted", Content: "Active preset: $name (${dark ? "Dark" : "Light"})"},
                Text{Class: "code", Content: "Theme: Themes.$name"},
                Row{
                    Gap: 8.0,
                    Button{
                        Class: "primary",
                        OnClick: () -> {
                            dark = !dark
                            window.ThemeMode = dark ? ThemeMode.Dark: ThemeMode.Light
                        },
                        Text(dark ? "Switch to Light": "Switch to Dark"),
                    },
                    Button{
                        OnClick: () -> {
                            fluent = !fluent
                            window.Theme = fluent ? Themes.Fluent: Themes.Default
                        },
                        Text("Next Theme"),
                    },
                    Theme.Scope(Themes.GitHubDark, () -> Button{Class: "primary", Text("GitHubDark Subtree"),}),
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
        ThemeTransition: Motion.Tween(TimeSpan.FromMilliseconds(220.0), Easing.EaseOut),
        Root: QuickStartCell(),
    }
    Application.Run(window)
}
