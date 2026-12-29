package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// Adaptive monochrome pills, soft fields and a sliding selection indicator.
    public prop Minimal Theme {
        get -> adaptive(minimal(false), minimal(true))
    }

    private func minimal(dark bool) Theme {
        let surface = dark ? Color.Hex(0x181819): Color.White
        let ink = dark ? Color.Hex(0xf7f7f6): Color.Hex(0x161617)
        let quiet = dark ? Color.Hex(0xb2b2b6): Color.Hex(0x606065)
        let soft = dark ? Color.Hex(0x28282a): Color.Hex(0xf3f3f4)
        let line = dark ? Color.Hex(0x404043): Color.Hex(0xdededf)
        let raised = dark ? Color.Hex(0x47474a): Color.White
        let s = neutralSpec(dark, surface, ink, quiet, line) with{
            Raised = soft,
            Field = soft,
            Sunken = soft,
            Hover = Mix(soft, ink, 0.07),
            Pressed = Mix(soft, ink, 0.14),
            Active = raised,
            HeadingFontWeight = 500,
            ControlHeight = 44.0,
            ControlRadius = 22.0,
            ControlPadding = 16.0,
            PanelPadding = 28.0,
            PanelRadius = 36.0,
            TransitionMs = 180.0,
            PanelShadows = []BoxShadow{
                BoxShadow{OffsetY: 12.0, Blur: 32.0, Color: Color.Black.WithOpacity(0.065)},
                BoxShadow{OffsetY: 2.0, Blur: 5.0, Color: Color.Black.WithOpacity(0.03)},
            },
        }
        let theme = BuildFromSpec(s)
        pressMotion(theme, Transform.Scaling(0.955), 80.0)
        theme.Button!!.BorderWidth = 0.0
        theme.Classes["outline"].BorderWidth = 1.0
        theme.Classes["outline"].BorderColor = quiet
        theme.TextEntry!!.BorderWidth = 0.0
        theme.TextEntry!!.BorderRadius = 16.0
        theme.TextEditor!!.BorderWidth = 0.0
        theme.TextEditor!!.BorderRadius = 16.0
        let indicator = Style{
            TransitionDuration: TimeSpan.FromMilliseconds(320.0),
            TransitionProperties: []TransitionProperty{TransitionProperty.Left},
            TransitionEasing: Easing.EaseOut,
            BorderRadius: 22.0,
            BackgroundColor: raised,
            BoxShadows: []BoxShadow{BoxShadow{OffsetY: 1.0, Blur: 4.0, Color: Color.Black.WithOpacity(0.13)}},
        }
        theme.SetClass("indicator", indicator)
        theme.SetClass(
            "segment",
            Style{
                BackgroundColor: Color.Transparent,
                HoverStyle: Style{BackgroundColor: Color.Transparent},
                ActiveStyle: Style{BackgroundColor: Color.Transparent},
            }
        )
        theme.SetClass("selected", Style{BasedOn: indicator, Color: ink, FontWeight: 600})
        theme.SetClass(
            "preview",
            Style{
                TransitionDuration: TimeSpan.FromMilliseconds(320.0),
                TransitionEasing: Easing.EaseOut,
                TransitionProperties: []TransitionProperty{TransitionProperty.Width, TransitionProperty.Height},
                BorderWidth: 1.0,
                BorderColor: line,
                BackgroundColor: Mix(soft, surface, 0.5),
            }
        )
        return theme
    }
}
