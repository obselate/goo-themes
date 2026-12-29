package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// Adaptive pinstriped panels, inset fields and glossy blue gel buttons.
    public prop Aqua Theme {
        get -> adaptive(aqua(false), aqua(true))
    }

    private func aqua(dark bool) Theme {
        let surface = dark ? Color.Hex(0x343a42): Color.Hex(0xfafbfc)
        let line = dark ? Color.Hex(0x0a111a): Color.Hex(0x898e96)
        let top = dark ? Color.Hex(0x747c8b): Color.White
        let middle = dark ? Color.Hex(0x414853): Color.Hex(0xd3d6da)
        let bottom = dark ? Color.Hex(0x525c68): Color.Hex(0xfcfcfc)
        let glint = Color.White.WithOpacity(dark ? 0.37: 0.94)
        let s = desktopSpec(dark, surface, line) with{
            Raised = bottom,
            Hover = top,
            Pressed = middle,
            Active = Color.Hex(0x57afff),
            Accent = Color.Hex(0x57afff),
            OnAccent = Color.Hex(0x001831),
            AccentHover = Color.Hex(0x76c8ff),
            AccentPressed = Color.Hex(0x419aef),
            ControlRadius = 17.0,
            PanelRadius = 12.0,
            ControlShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: -1.0, Blur: 2.0, Color: Color.Black.WithOpacity(0.13)},
                BoxShadow{Inset: true, OffsetY: 1.0, Blur: 1.0, Color: glint},
                BoxShadow{OffsetY: 2.0, Blur: 2.0, Color: Color.Rgba(13, 37, 67, 48)},
            },
            FieldShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: 2.0, Blur: 3.0, Color: Color.Black.WithOpacity(0.13)}
            },
        }
        let theme = BuildFromSpec(s)
        for name in[]string{"card", "panel"} {
            theme.Classes[name].BackgroundImageSource = pinstripes.Value
            theme.Classes[name].BackgroundImageFit = ContentFit.Cover
        }
        let pearl = LinearGradient(
            []GradientStop{
                GradientStop(0.0, top),
                GradientStop(0.44, Mix(top, middle, 0.45)),
                GradientStop(0.52, middle),
                GradientStop(1.0, bottom),
            }
        )
        let gel = LinearGradient(
            []GradientStop{
                GradientStop(0.0, Color.Hex(0x4e9bf0)),
                GradientStop(0.10, Color.Hex(0xd9f8ff)),
                GradientStop(0.44, Color.Hex(0x74bcff)),
                GradientStop(0.50, Color.Hex(0x3793fa)),
                GradientStop(0.70, s.Accent),
                GradientStop(0.96, Color.Hex(0xb1f6ff)),
                GradientStop(1.0, Color.Hex(0x82dafa)),
            }
        )
        pressMotion(theme, Transform{TranslateY: 1.0, Scale: 0.965}, 70.0)
        glossyButtons(theme, s, pearl, gel, Color.Hex(0x2464b5))
        for name in[]string{"primary", "selected"} {
            theme
                .Classes[name]
                .BoxShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: -1.0, Blur: 2.0, Color: Color.Rgba(6, 89, 152, 102)},
                BoxShadow{Inset: true, OffsetY: 1.0, Blur: 2.0, Color: Color.Rgba(19, 59, 129, 128)},
                BoxShadow{OffsetY: 2.0, Blur: 4.0, Color: Color.Rgba(0, 67, 164, 71)},
            }
        }
        theme.SetClass(
            "preview",
            Style{
                TransitionDuration: TimeSpan.FromMilliseconds(285.0),
                TransitionEasing: Easing.EaseOut,
                TransitionProperties: []TransitionProperty{TransitionProperty.Width, TransitionProperty.Height},
                BorderWidth: 4.0,
                BorderColor: top,
                BackgroundGradient: gel,
                BoxShadow: BoxShadow{OffsetY: 2.0, Blur: 5.0, Color: Color.Rgba(11, 25, 59, 96)},
            }
        )
        return theme
    }

    private let pinstripes Lazy[ImageSource] = Lazy[ImageSource](() -> pattern(Color.Black, 1))
}
