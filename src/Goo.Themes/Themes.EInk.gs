package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// Adaptive paper grain, serif type, ruled fields and instant ink inversion.
    public prop EInk Theme {
        get -> adaptive(eInk(false), eInk(true))
    }

    private func eInk(dark bool) Theme {
        let paper = dark ? Color.Hex(0x20211e): Color.Hex(0xf6f5ed)
        let ink = dark ? Color.Hex(0xefeee6): Color.Hex(0x22231e)
        let muted = dark ? Color.Hex(0xc6c6bb): Color.Hex(0x53544c)
        let tint = Mix(paper, ink, 0.12)
        let s = neutralSpec(dark, paper, ink, muted, ink) with{
            Raised = paper,
            Field = paper,
            Hover = tint,
            Pressed = ink,
            Active = ink,
            Sunken = tint,
            AccentPressed = paper,
            AccentSelectedClass = true,
            DangerFill = ink,
            DangerHover = Mix(ink, paper, 0.1),
            DangerQuiet = tint,
            FontFamily = "Source Serif 4, Georgia, Noto Serif, DejaVu Serif, Vend Sans",
            FontSize = 16.0,
            ControlHeight = 42.0,
            ControlRadius = 4.0,
            PanelRadius = 7.0,
            PanelPadding = 22.0,
            FocusRingOffset = 3.0,
            PanelShadows = []BoxShadow{},
            OverlayShadows = []BoxShadow{BoxShadow{OffsetX: 3.0, OffsetY: 3.0, Color: ink}},
        }
        let theme = BuildFromSpec(s)
        let card = theme.Classes["card"]
        card.BackgroundImageSource = dark ? lightGrain.Value: darkGrain.Value
        card.BackgroundImageFit = ContentFit.Cover
        theme.Button!!.HoverStyle!!.BorderStyle = BorderStyle.Dotted
        theme.Button!!.ActiveStyle!!.Color = paper
        theme.Classes["primary"].ActiveStyle!!.Color = ink
        theme.Classes["selected"].ActiveStyle = Style{BackgroundColor: paper, Color: ink}
        theme.Classes["selected"].HoverStyle = Style{BackgroundColor: s.AccentHover}
        theme.Classes["danger"].BorderStyle = BorderStyle.Dashed
        theme.Classes["danger"].BorderColor = paper
        theme.TextEntry!!.BorderWidth = Edges(0.0, 0.0, 1.0)
        theme.TextEntry!!.BorderRadius = 0.0
        theme.TextEntry!!.FontFamily = s.MonoFontFamily
        theme.TextEntry!!.FontWeight = 500
        theme.TextEditor!!.BorderRadius = 0.0
        theme.SetClass("preview", Style{BorderWidth: 1.0, BorderColor: ink, BackgroundColor: paper})
        return theme
    }

    private let lightGrain Lazy[ImageSource] = Lazy[ImageSource](() -> pattern(Color.White, 3))
    private let darkGrain Lazy[ImageSource] = Lazy[ImageSource](() -> pattern(Color.Black, 3))
}
