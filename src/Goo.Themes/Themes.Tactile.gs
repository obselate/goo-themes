package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// Adaptive raised keys with animated travel, inset fields and a recessed display.
    public prop Tactile Theme {
        get -> adaptive(tactile(false), tactile(true))
    }

    private func tactile(dark bool) Theme {
        let body = dark ? Color.Hex(0x343537): Color.Hex(0xe1e1de)
        let rim = dark ? Color.Hex(0x161719): Color.Hex(0xababa7)
        let ink = dark ? Color.Hex(0xf4f4f2): Color.Hex(0x202122)
        let key = dark ? Color.Hex(0x535559): Color.Hex(0xfafaf8)
        let light = Color.White.WithOpacity(dark ? 0.19: 0.75)
        let lip = dark ? Color.Hex(0x151619): Color.Hex(0xb3b3ad)
        let field = dark ? Color.Hex(0x242426): Color.Hex(0xf6f6f3)
        let accent = dark ? Color.Hex(0xf3f3f1): Color.Hex(0x252628)
        let quiet = dark ? Color.Hex(0xc0c1c0): Color.Hex(0x565752)
        let s = neutralSpec(dark, body, ink, quiet, rim) with{
            Raised = key,
            Field = field,
            Hover = Mix(key, ink, 0.06),
            Pressed = Mix(key, Color.Black, 0.12),
            Active = dark ? Color.Hex(0x232426): Color.Hex(0xc6c6c1),
            Accent = accent,
            OnAccent = dark ? Color.Hex(0x202124): Color.White,
            AccentHover = Mix(accent, body, 0.1),
            AccentPressed = Mix(accent, Color.Black, 0.12),
            Sunken = field,
            FontWeight = 500,
            LabelFontWeight = 600,
            ControlHeight = 40.0,
            ControlRadius = 10.0,
            PanelRadius = 24.0,
            PanelPadding = 24.0,
            TransitionMs = 180.0,
            FocusRingOffset = 1.0,
            ControlShadows = keyShadows(light, lip),
            FieldShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: 2.0, Blur: 4.0, Color: Color.Black.WithOpacity(0.14)},
                BoxShadow{OffsetY: 1.0, Color: light},
            },
            PanelShadows = []BoxShadow{
                BoxShadow{Inset: true, OffsetY: 2.0, Blur: 1.0, Color: light},
                BoxShadow{OffsetY: 4.0, Color: rim},
                BoxShadow{OffsetY: 8.0, Blur: 10.0, Color: Color.Black.WithOpacity(0.07)},
                BoxShadow{OffsetY: 18.0, Blur: 32.0, Color: Color.Black.WithOpacity(0.13)},
            },
        }
        let theme = BuildFromSpec(s)
        let down = []BoxShadow{
            BoxShadow{Inset: true, OffsetY: 2.0, Blur: 5.0, Color: Color.Black.WithOpacity(0.27)},
            BoxShadow{OffsetY: 1.0, Color: light},
            BoxShadow{Color: Color.Transparent},
        }
        pressMotion(theme, Transform.Translation(0.0, 4.0), 65.0)
        theme.Button!!.ActiveStyle!!.BoxShadows = down
        theme.Button!!.DisabledStyle!!.BoxShadows = []BoxShadow{}
        for name in[]string{"outline", "ghost", "link", "row", "subtle"} {
            let flat = theme.Classes[name]
            flat.BoxShadows = []BoxShadow{}
            flat.ActiveStyle = Style{BoxShadows: []BoxShadow{}, Transform: Transform.Identity}
        }
        let primary = theme.Classes["primary"]
        primary.BoxShadows = keyShadows(Color.White.WithOpacity(0.19), dark ? Color.Hex(0x989998): Color.Hex(0x111111))
        let selected = theme.Classes["selected"]
        selected.Transform = Transform.Translation(0.0, 2.0)
        selected.BoxShadows = down
        selected.HoverStyle = Style{BackgroundColor: Mix(s.Active, ink, 0.06)}
        theme.TextEntry!!.FontFamily = s.MonoFontFamily
        theme.TextEntry!!.FontSize = 16.0
        theme.TextEditor!!.BoxShadows = s.FieldShadows
        theme.SetClass(
            "display",
            Style{
                BackgroundColor: Color.Hex(0x242628),
                Color: Color.Hex(0xf6f7f3),
                FontFamily: s.MonoFontFamily,
                BorderWidth: 2.0,
                BorderColor: Color.Hex(0x111213),
                BorderRadius: 13.0,
                BoxShadows: []BoxShadow{
                    BoxShadow{Inset: true, OffsetY: 4.0, Blur: 8.0, Color: Color.Black.WithOpacity(0.6)},
                    BoxShadow{OffsetY: 1.0, Color: light},
                },
            }
        )
        theme.SetClass(
            "preview",
            Style{
                TransitionDuration: TimeSpan.FromMilliseconds(320.0),
                TransitionEasing: Easing.EaseOut,
                TransitionProperties: []TransitionProperty{TransitionProperty.Width, TransitionProperty.Height},
                BorderWidth: 1.5,
                BorderColor: Color.Hex(0xebeeeb),
                BackgroundColor: Color.White.WithOpacity(0.08),
            }
        )
        return theme
    }

    private func keyShadows(light Color, lip Color)[]BoxShadow -> []BoxShadow{
        BoxShadow{Inset: true, OffsetY: 2.0, Color: light},
        BoxShadow{OffsetY: 3.0, Color: lip},
        BoxShadow{OffsetY: 4.0, Blur: 5.0, Color: Color.Black.WithOpacity(0.13)},
    }
}
