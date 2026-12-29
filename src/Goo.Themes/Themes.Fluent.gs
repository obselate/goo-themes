package Goo.Themes

import Goo

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    internal func FluentLightSpec() PaletteSpec -> BoneSpec() with{
        Canvas = Color.Parse("#f3f3f3"),
        Panel = Color.Parse("#f9f9f9"),
        Raised = Color.Parse("#fdfdfd"),
        Overlay = Color.Parse("#fcfcfc"),
        Field = Color.Parse("#ffffff"),
        Hover = Color.Parse("#f0f0f0"),
        Pressed = Color.Parse("#f3f3f3"),
        Border = Color.Parse("#eaeaea"),
        InputBorder = Color.Parse("#8d8d8d"),
        StrongBorder = Color.Parse("#8d8d8d"),
        Text = Color.Parse("#1a1a1a"),
        MutedText = Color.Parse("#5f5f5f"),
        Placeholder = Color.Parse("#5f5f5f"),
        FaintText = Color.Parse("#5f5f5f"),
        SubtleText = Color.Parse("#5f5f5f"),
        DisabledText = Color.Parse("#9f9f9f"),
        Accent = Color.Parse("#005fb8"),
        OnAccent = Color.Parse("#ffffff"),
        AccentHover = Color.Parse("#196fbf"),
        AccentPressed = Color.Parse("#337fc6"),
        Info = Color.Parse("#005fb7"),
        InfoFill = Color.Parse("#f6f6f6"),
        Success = Color.Parse("#0f7b0f"),
        SuccessFill = Color.Parse("#dff6dd"),
        Warning = Color.Parse("#9d5d00"),
        WarningFill = Color.Parse("#fff4ce"),
        Danger = Color.Parse("#c42b1c"),
        DangerFill = Color.Parse("#c42b1c"),
        DangerHover = Color.Parse("#b02618"),
        DangerQuiet = Color.Parse("#fde7e9"),
        Sunken = Color.Parse("#f3f3f3"),
        Active = Color.Parse("#f0f0f0"),
        Link = Color.Parse("#003e92"),
        Focus = Color.Parse("#1a1a1a"),
        Scrollbar = Color.Parse("#8d8d8d"),
        Backdrop = Color.Rgba(0, 0, 0, 77),
        FontFamily = "Segoe UI, Vend Sans",
        MonoFontFamily = "Cascadia Mono, JetBrains Mono",
        LineHeight = 20.0 / 14.0,
        LabelFontSize = 14.0,
        LabelFontWeight = 400,
        ControlRadius = 4.0,
        PanelRadius = 8.0,
        RadiusMd = 4.0,
        RadiusLg = 8.0,
        RadiusXl = 8.0,
        UseSubtleControlStroke = true,
        ScrollbarThickness = 2.0,
        HoverSelectedClass = true,
        TransitionMs = 83.0,
        PanelShadows = []BoxShadow{},
        OverlayShadows = []BoxShadow{BoxShadow{OffsetY: 8.0, Blur: 16.0, Color: Color.Black.WithOpacity(0.14)}},
        ControlShadows = []BoxShadow{BoxShadow{Inset: true, OffsetY: -1.0, Color: Color.Rgba(0, 0, 0, 26)}},
        FieldShadows = []BoxShadow{},
    }

    internal func FluentDarkSpec() PaletteSpec -> InkSpec() with{
        Dark = true,
        Canvas = Color.Parse("#202020"),
        Panel = Color.Parse("#282828"),
        Raised = Color.Parse("#2d2d2d"),
        Overlay = Color.Parse("#2c2c2c"),
        Field = Color.Parse("#2d2d2d"),
        Hover = Color.Parse("#353535"),
        Pressed = Color.Parse("#303030"),
        Border = Color.Parse("#3a3a3a"),
        InputBorder = Color.Parse("#9d9d9d"),
        StrongBorder = Color.Parse("#9d9d9d"),
        Text = Color.Parse("#ffffff"),
        MutedText = Color.Parse("#cecece"),
        Placeholder = Color.Parse("#cecece"),
        FaintText = Color.Parse("#cecece"),
        SubtleText = Color.Parse("#cecece"),
        DisabledText = Color.Parse("#767676"),
        Accent = Color.Parse("#60cdff"),
        OnAccent = Color.Parse("#000000"),
        AccentHover = Color.Parse("#5abce9"),
        AccentPressed = Color.Parse("#53aad2"),
        Info = Color.Parse("#60cdff"),
        InfoFill = Color.Parse("#2e2e2e"),
        Success = Color.Parse("#6ccb5f"),
        SuccessFill = Color.Parse("#393d1b"),
        Warning = Color.Parse("#fce100"),
        WarningFill = Color.Parse("#433519"),
        Danger = Color.Parse("#ff99a4"),
        DangerFill = Color.Parse("#c42b1c"),
        DangerHover = Color.Parse("#ce3f37"),
        DangerQuiet = Color.Parse("#442726"),
        Sunken = Color.Parse("#1c1c1c"),
        Active = Color.Parse("#353535"),
        Link = Color.Parse("#99ebff"),
        Focus = Color.Parse("#ffffff"),
        Scrollbar = Color.Parse("#9d9d9d"),
        Backdrop = Color.Rgba(0, 0, 0, 77),
        FontFamily = "Segoe UI, Vend Sans",
        MonoFontFamily = "Cascadia Mono, JetBrains Mono",
        LineHeight = 20.0 / 14.0,
        LabelFontSize = 14.0,
        LabelFontWeight = 400,
        ControlRadius = 4.0,
        PanelRadius = 8.0,
        RadiusMd = 4.0,
        RadiusLg = 8.0,
        RadiusXl = 8.0,
        UseSubtleControlStroke = true,
        ScrollbarThickness = 2.0,
        HoverSelectedClass = true,
        TransitionMs = 83.0,
        PanelShadows = []BoxShadow{},
        OverlayShadows = []BoxShadow{BoxShadow{OffsetY: 8.0, Blur: 16.0, Color: Color.Black.WithOpacity(0.26)}},
        ControlShadows = []BoxShadow{BoxShadow{Inset: true, OffsetY: 1.0, Color: Color.Rgba(255, 255, 255, 6)}},
        FieldShadows = []BoxShadow{},
    }

    private func buildFluentMica(dark bool) Theme {
        let baseTheme = BuildFromSpec(dark ? FluentDarkSpec(): FluentLightSpec())
        let overlay = baseTheme.GetColor("overlay", Color.Parse("#fcfcfc"))
        let glass = WithGlass(baseTheme)
        glass.SetColor("overlay", overlay.WithOpacity(dark ? 0.5: 0.6))
        glass.SetMetric("overlay-blur", 30.0)
        glass.SetColor("hover", dark ? Color.Rgba(255, 255, 255, 15): Color.Rgba(0, 0, 0, 9))
        glass.SetColor("pressed", dark ? Color.Rgba(255, 255, 255, 10): Color.Rgba(0, 0, 0, 6))
        glass.SetColor("active", dark ? Color.Rgba(255, 255, 255, 15): Color.Rgba(0, 0, 0, 9))
        glass.SetColor("highlight", Color.Transparent)
        glass.SetColor("hairline", dark ? Color.Rgba(255, 255, 255, 24): Color.Rgba(0, 0, 0, 41))
        glass.SetClass("overlay", Style{BackgroundColor: overlay.WithOpacity(dark ? 0.5: 0.6), BackdropBlur: 30.0})
        glass.HighContrast = WithHighContrast(baseTheme)
        return glass
    }

    /// Adaptive Windows 11 Fluent theme with light and dark variants.
    public prop Fluent Theme {
        get {
            let light = FluentLight
            light.Dark = FluentDark
            return light
        }
    }

    /// Adaptive Fluent theme over Mica on Windows and blur on other systems, with blurred acrylic overlays.
    public prop FluentMica Theme {
        get {
            let light = buildFluentMica(false)
            light.Dark = buildFluentMica(true)
            return light
        }
    }

    /// Fixed light Windows 11 Fluent palette.
    public prop FluentLight Theme {
        get {
            let theme = BuildFromSpec(FluentLightSpec())
            theme.HighContrast = WithHighContrast(theme)
            return theme
        }
    }

    /// Fixed dark Windows 11 Fluent palette.
    public prop FluentDark Theme {
        get {
            let theme = BuildFromSpec(FluentDarkSpec())
            theme.HighContrast = WithHighContrast(theme)
            return theme
        }
    }
}
