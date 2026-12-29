package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// Adaptive glass panels and split gradients with an opaque fallback for systems without blur.
    public prop Aero Theme {
        get -> adaptive(aero(false), aero(true))
    }

    private func aero(dark bool) Theme {
        let sky = dark ? Color.Hex(0x326a95): Color.Hex(0xe1f5ff)
        let rim = dark ? Color.Hex(0x79ccff): Color.Hex(0x276c9e)
        let tint = dark ? Color.Hex(0x102b4d): Color.Hex(0xcbeafe)
        let glare = dark ? Color.Rgba(188, 222, 251, 128): Color.Rgba(250, 255, 255, 204)
        let face = dark ? Color.Hex(0x28323e): Color.Hex(0xf0f1f3)
        let line = dark ? Color.Hex(0x0c1621): Color.Hex(0x7f8995)
        let s = desktopSpec(dark, tint, line) with{
            Panel = face,
            Raised = dark ? Color.Hex(0x405062): Color.Hex(0xededed),
            Hover = sky,
            Pressed = dark ? Color.Hex(0x254769): Color.Hex(0x95c9eb),
            Active = sky,
            Accent = dark ? Color.Hex(0x125789): Color.Hex(0xb8e3fc),
            AccentHover = sky,
            AccentPressed = dark ? Color.Hex(0x104c77): Color.Hex(0x91d4ff),
            InputBorder = Color.Hex(0x8a9bae),
            UseSubtleControlStroke = true,
            ControlRadius = 4.0,
            PanelRadius = 10.0,
            OverlayBlur = 12.0,
            ControlShadows = []BoxShadow{BoxShadow{Inset: true, Spread: 1.0, Color: glare}},
            FieldShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: 1.0, Blur: 1.0, Color: Color.Rgba(18, 34, 58, 18)}
            },
        }
        let theme = BuildFromSpec(s)
        theme.Backdrop = WindowBackdrop.Blurred
        theme.BackdropFallbackColor = tint
        let glassTint = tint.WithOpacity(dark ? 0.65: 0.70)
        theme.BackgroundColor = glassTint
        theme.SetColor("glass", glassTint)
        let reflection = LinearGradient(
            98.0,
            []GradientStop{
                GradientStop(0.0, glassTint),
                GradientStop(0.07, glassTint),
                GradientStop(0.071, glare),
                GradientStop(0.18, glassTint),
                GradientStop(0.181, glare),
                GradientStop(0.25, glassTint),
                GradientStop(0.69, glassTint),
                GradientStop(0.692, glare),
                GradientStop(0.85, glassTint),
            }
        )
        for name in[]string{"card", "overlay"} {
            let glass = theme.Classes[name]
            glass.BackgroundColor = tint.WithOpacity(dark ? 0.78: 0.74)
            glass.BackgroundGradient = reflection
            glass.BackdropBlur = s.OverlayBlur
            glass.BorderColor = dark ? Color.Hex(0x243854): Color.Hex(0x387099)
            glass.BoxShadows = []BoxShadow{
                BoxShadow{Inset: true, Spread: 1.0, Color: glare},
                BoxShadow{Inset: true, Blur: 10.0, Color: Color.Rgba(181, 220, 255, 110)},
                BoxShadow{OffsetY: 4.0, Blur: 14.0, Color: Color.Rgba(0, 17, 34, 62)},
            }
        }
        let silver = LinearGradient(
            []GradientStop{
                GradientStop(0.0, dark ? Color.Hex(0x596879): Color.Hex(0xfefefe)),
                GradientStop(0.49, s.Raised),
                GradientStop(0.50, dark ? Color.Hex(0x304053): Color.Hex(0xdedede)),
                GradientStop(1.0, dark ? Color.Hex(0x293443): Color.Hex(0xd4d4d4)),
            }
        )
        let blue = LinearGradient(
            []GradientStop{
                GradientStop(0.0, s.Field),
                GradientStop(0.48, sky),
                GradientStop(0.50, s.Accent),
                GradientStop(1.0, dark ? Color.Hex(0x1e74a1): Color.Hex(0xa5dcf7)),
            }
        )
        pressMotion(theme, Transform.Translation(0.0, 1.0), 65.0)
        glossyButtons(theme, s, silver, blue, rim)
        theme.Button!!.HoverStyle!!.BackgroundGradient = blue
        theme.Button!!.HoverStyle!!.BorderColor = rim
        theme.Button!!.HoverStyle!!.BoxShadows = []BoxShadow{
            BoxShadow{Inset: true, Spread: 1.0, Color: glare},
            BoxShadow{Blur: 6.0, Color: Color.Rgba(59, 188, 255, 150)},
        }
        theme.SetClass(
            "preview",
            Style{
                TransitionDuration: TimeSpan.FromMilliseconds(285.0),
                TransitionEasing: Easing.EaseOut,
                TransitionProperties: []TransitionProperty{TransitionProperty.Width, TransitionProperty.Height},
                BorderWidth: 1.0,
                BorderColor: rim,
                BackgroundGradient: blue,
                BoxShadow: BoxShadow{OffsetY: 1.0, Blur: 4.0, Color: Color.Rgba(9, 41, 82, 130)},
            }
        )
        return theme
    }
}
