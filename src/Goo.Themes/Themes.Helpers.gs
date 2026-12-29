package Goo.Themes

import Goo
import System

internal data struct PaletteSpec {
    var Dark bool
    var Canvas Color
    var Panel Color
    var Raised Color
    var Overlay Color
    var Field Color
    var Hover Color
    var Pressed Color
    var Border Color
    var InputBorder Color
    var StrongBorder Color
    var Text Color
    var MutedText Color
    var Placeholder Color
    var FaintText Color
    var SubtleText Color
    var DisabledText Color
    var Accent Color
    var OnAccent Color
    var AccentHover Color
    var AccentPressed Color
    var Info Color
    var InfoFill Color
    var Success Color
    var SuccessFill Color
    var Warning Color
    var WarningFill Color
    var Danger Color
    var DangerFill Color
    var DangerHover Color
    var DangerQuiet Color
    var Sunken Color
    var Active Color
    var Link Color
    var Focus Color
    var Scrollbar Color
    var Backdrop Color = Color.Rgba(0, 0, 0, 204)
    var FontFamily string = "Vend Sans"
    var MonoFontFamily string = "JetBrains Mono"
    var FontSize float64 = 14.0
    var FontWeight int32 = 400
    var LineHeight float64 = 1.4
    var CaptionFontSize float64 = 12.0
    var LabelFontSize float64 = 12.0
    var LabelFontWeight int32 = 500
    var HeadingFontSize float64 = 18.0
    var HeadingFontWeight int32 = 600
    var ControlHeight float64 = 32.0
    var ControlMinWidth float64 = 64.0
    var ControlPadding float64 = 12.0
    var ControlGap float64 = 8.0
    var PanelPadding float64 = 16.0
    var ControlRadius float64 = 6.0
    var PanelRadius float64 = 10.0
    var RadiusSm float64 = 4.0
    var RadiusMd float64 = 6.0
    var RadiusLg float64 = 10.0
    var RadiusXl float64 = 14.0
    var BorderWidth float64 = 1.0
    var Spacing float64 = 4.0
    var FocusRingWidth float64 = 2.0
    var FocusRingOffset float64 = 2.0
    var DisabledOpacity float64 = 0.5
    var TransitionMs float64 = 0.0
    var MotionFastMs float64 = 120.0
    var MotionNormalMs float64 = 200.0
    var MotionSlowMs float64 = 320.0
    var SpinnerPeriodMs float64 = 1000.0
    var OverlayBlur float64 = 24.0
    var UseSubtleControlStroke bool = false
    var ScrollbarThickness float64 = 6.0
    var HoverSelectedClass bool = false
    var AccentSelectedClass bool = false
    var PanelShadows[]?BoxShadow
    var OverlayShadows[]?BoxShadow
    var ControlShadows[]?BoxShadow
    var FieldShadows[]?BoxShadow
    var SyntaxKeyword Color
    var SyntaxString Color
    var SyntaxNumber Color
    var SyntaxComment Color
    var SyntaxFunction Color
    var SyntaxType Color
    var SyntaxPunctuation Color
    var DiffAdded Color
    var DiffRemoved Color
    var DiffChanged Color
    var DiffAddedFill Color
    var DiffRemovedFill Color
    var DiffChangedFill Color
}

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    private func pattern(dots bool) ImageSource {
        // Goo clips intrinsic-size backgrounds without tiling. Share one texture per pattern across both modes.
        let width = 2560
        let height = 1440
        let pixels = [width * height * 4]uint8
        let stride = dots ? 3: 1
        let alpha = dots ? uint8(48): uint8(15)
        let gray = dots ? uint8(24): uint8(0)
        for y in 0 ... height / 3 {
            var x = 0
            while x < width {
                let i = (y * 3 * width + x) * 4
                pixels[i] = gray
                pixels[i + 1] = gray
                pixels[i + 2] = gray
                pixels[i + 3] = alpha
                x += stride
            }
        }
        return ImageSource(width, height, pixels)
    }

    private func desktopSpec(dark bool, surface Color, border Color) PaletteSpec {
        let ink = dark ? Color.Hex(0xf1f7ff): Color.Hex(0x111522)
        let quiet = dark ? Color.Hex(0xcfdeee): Color.Hex(0x485566)
        let field = dark ? Color.Hex(0x202831): Color.White
        return (dark ? InkSpec(): BoneSpec()) with{
            Canvas = surface,
            Panel = surface,
            Overlay = surface,
            Field = field,
            Sunken = Mix(surface, ink, 0.08),
            Border = border,
            InputBorder = border,
            StrongBorder = quiet,
            Text = ink,
            MutedText = quiet,
            Placeholder = quiet,
            SubtleText = quiet,
            OnAccent = ink,
            Focus = dark ? Color.Hex(0x80e3ff): Color.Hex(0x0057bc),
            TransitionMs = 155.0,
            AccentSelectedClass = true,
        }
    }

    private func glossyButtons(theme Theme, s PaletteSpec, normal Gradient, accent Gradient, rim Color) {
        theme.CaretColor = s.Focus
        theme.TextEntry!!.CaretColor = s.Focus
        theme.TextEditor!!.CaretColor = s.Focus
        theme.TextEntry!!.BorderRadius = 2.0
        theme.TextEntry!!.BorderColor = s.InputBorder
        theme.TextEditor!!.BorderRadius = 2.0
        theme.TextEditor!!.BorderColor = s.InputBorder
        theme.TextEditor!!.BoxShadows = s.FieldShadows
        theme.Button!!.BackgroundGradient = normal
        theme.Button!!.HoverStyle!!.BackgroundGradient = shade(normal, Color.White, 0.10)
        theme.Button!!.ActiveStyle!!.BackgroundGradient = shade(normal, Color.Black, 0.12)
        theme.Button!!.DisabledStyle = Style{Opacity: 0.55}
        for name in[]string{"outline", "ghost", "row", "link", "subtle", "danger"} {
            let flat = theme.Classes[name]
            flat.BoxShadows = []BoxShadow{}
            let hover = flat.HoverStyle ?? Style{BackgroundColor: s.Hover}
            hover.BoxShadows = []BoxShadow{}
            flat.HoverStyle = hover
            flat.ActiveStyle ??= Style{BackgroundColor: s.Pressed}
            clearGradient(flat)
        }
        theme.Classes["danger"].Color = Color.White
        for name in[]string{"primary", "selected"} {
            let style = theme.Classes[name]
            style.BackgroundGradient = accent
            style.BorderColor = rim
            style.HoverStyle = Style{BackgroundGradient: shade(accent, Color.White, 0.10)}
            style.ActiveStyle = Style{BackgroundGradient: shade(accent, Color.Black, 0.12)}
        }
    }

    private func clearGradient(style Style) {
        // A fill color alone leaves the inherited button gradient on top.
        style.BackgroundGradient = nil
        style.HoverStyle ??= Style{}
        style.ActiveStyle ??= Style{}
        style.HoverStyle!!.BackgroundGradient = nil
        style.ActiveStyle!!.BackgroundGradient = nil
    }

    private func shade(gradient Gradient, color Color, amount float64) Gradient {
        let stops = [gradient.Stops.Count]GradientStop
        for i in 0 ... stops.Length {
            let stop = gradient.Stops[i]
            stops[i] = GradientStop(stop.Offset, Mix(stop.Color, color, amount))
        }
        return LinearGradient(stops)
    }

    private func adaptive(light Theme, dark Theme) Theme {
        light.Dark = dark
        let contrast = WithHighContrast(light)
        light.HighContrast = contrast
        dark.HighContrast = contrast.Dark
        return light
    }

    private func pressMotion(theme Theme, transform Transform, milliseconds float64) {
        theme.Button!!.Transform = Transform.Identity
        theme.Button!!.TransitionProperties = []TransitionProperty{TransitionProperty.All}
        theme.Button!!.ActiveStyle!!.Transform = transform
        theme.Button!!.ActiveStyle!!.TransitionDuration = TimeSpan.FromMilliseconds(milliseconds)
    }

    private func neutralSpec(dark bool, surface Color, ink Color, muted Color, border Color) PaletteSpec ->
    (dark ? InkSpec(): BoneSpec()) with{
        Canvas = surface,
        Panel = surface,
        Overlay = surface,
        Border = border,
        InputBorder = border,
        StrongBorder = muted,
        Text = ink,
        MutedText = muted,
        Placeholder = muted,
        SubtleText = muted,
        FaintText = muted,
        DisabledText = Mix(ink, surface, 0.48),
        Accent = ink,
        AccentHover = Mix(ink, surface, 0.1),
        AccentPressed = Mix(ink, surface, 0.18),
        OnAccent = surface,
        DangerFill = dark ? Color.Hex(0xff9487): Color.Hex(0xb8322a),
        DangerHover = dark ? Color.Hex(0xffb1a6): Color.Hex(0xa62a22),
        Focus = ink,
        Link = ink,
        FontSize = 15.0,
        HeadingFontSize = 23.0,
        LineHeight = 1.3,
        ControlShadows = []BoxShadow{},
        FieldShadows = []BoxShadow{},
    }

    /// Returns a glass variant of a theme over the native window material: Mica on Windows and blur on other systems.
    /// The material follows Window.ThemeMode, so set it when the theme has only a dark or only a light variant.
    /// @param theme The source theme to adapt.
    /// @returns A new Theme with a translucent window background and translucent overlay surfaces.
    public func WithGlass(theme Theme) Theme {
        if Object.ReferenceEquals(theme, nil) {
            throw ArgumentNullException("theme")
        }
        let canvas = theme.BackgroundColor ?? theme.GetColor("canvas", Color.Hex(0xF3F3F1))
        let fg = theme.Color ?? theme.GetColor("text", Color.Hex(0x17181C))
        let overlay = theme.GetColor("overlay", canvas)
        let dark = ColorLuminance(fg) > ColorLuminance(canvas)
        let alpha = OperatingSystem.IsWindows() || OperatingSystem.IsMacOS() ? 0.0: GlassAlpha(canvas, fg)
        let glassBg = canvas.WithOpacity(Math.Min(alpha, float64(canvas.A) / 255.0))
        let highlight = Color.White.WithOpacity(dark ? 0.1: 0.6)
        let hairline = Color.Black.WithOpacity(dark ? 0.55: 0.14)
        let result = Theme{
            BasedOn: theme,
            BackgroundColor: glassBg,
            Backdrop: OperatingSystem.IsWindows() ? WindowBackdrop.Mica: WindowBackdrop.Blurred,
            BackdropFallbackColor: canvas.WithOpacity(1.0),
        }
        result.SetColor("glass", glassBg)
        result.SetColor("overlay", overlay.WithOpacity(0.88))
        result.SetColor("highlight", highlight)
        result.SetColor("hairline", hairline)
        result.SetClass(
            "overlay",
            Style{BackgroundColor: overlay.WithOpacity(0.88), BackdropBlur: theme.GetMetric("overlay-blur", 24.0),}
        )
        if let darkVariant = theme.Dark {
            result.Dark = WithGlass(darkVariant)
        }
        if let hc = theme.HighContrast {
            result.HighContrast = hc
        }
        return result
    }

    /// Returns a high-contrast variant of a theme with strengthened text, borders, and focus outlines.
    /// @param theme The source theme to adapt for high contrast.
    /// @returns A new Theme with boosted contrast ratios for text, borders, and semantic accents.
    public func WithHighContrast(theme Theme) Theme {
        if Object.ReferenceEquals(theme, nil) {
            throw ArgumentNullException("theme")
        }
        let canvas = theme.BackgroundColor ?? theme.GetColor("canvas", Color.Hex(0xF3F3F1))
        let text = theme.Color ?? theme.GetColor("text", Color.Hex(0x17181C))
        let panel = theme.GetColor("panel", canvas)
        let raised = theme.GetColor("raised", panel)
        let overlay = theme.GetColor("overlay", panel)
        let field = theme.GetColor("field", panel)
        let hover = theme.GetColor("hover", raised)
        let pressed = theme.GetColor("pressed", hover)
        let sunken = theme.GetColor("sunken", canvas)
        let active = theme.GetColor("active", hover)
        var surface = canvas
        for color in[]Color{panel, raised, overlay, field, hover, pressed, sunken, active} {
            if color.A == uint8(255) && Contrast(text, color) < Contrast(text, surface) {
                surface = color
            }
        }
        let baseAccent = theme.GetColor("accent", Color.Hex(0x2F67E0))
        let accent = Legible(baseAccent, text, surface, 7.0)
        let parent = theme.BasedOn as Theme
        let glossy = theme.Button?.BackgroundGradient != nil || parent?.Button?.BackgroundGradient != nil
        let reverse = ColorLuminance(accent) < 0.18 ? Color.White: Color.Black
        let onAccent = glossy ? reverse: Legible(theme.GetColor("on-accent", canvas), canvas, accent, 7.0)
        let accentHover = Legible(theme.GetColor("accent-hover", accent), text, surface, 7.0)
        let accentPressed = Legible(theme.GetColor("accent-pressed", accent), text, surface, 7.0)
        let onPressed = Contrast(onAccent, accentPressed) >= Contrast(text, accentPressed) ? onAccent: text
        let info = Legible(theme.GetColor("info", baseAccent), text, surface, 7.0)
        let success = Legible(theme.GetColor("success", Color.Hex(0x21703F)), text, surface, 7.0)
        let warning = Legible(theme.GetColor("warning", Color.Hex(0x8A5A00)), text, surface, 7.0)
        let danger = Legible(theme.GetColor("danger", Color.Hex(0xB8322A)), text, surface, 7.0)
        let dangerFill = Legible(theme.GetColor("danger-fill", danger), text, surface, 7.0)
        let dangerHover = Legible(theme.GetColor("danger-hover", dangerFill), text, surface, 7.0)
        let link = Legible(theme.GetColor("link", accent), text, surface, 7.0)
        let focus = Legible(theme.GetColor("focus", accent), text, surface, 3.0)
        let bw = Math.Max(2.0, theme.GetMetric("border-width", 1.0))
        let result = Theme{
            BasedOn: theme,
            Button: Style{
                BorderWidth: bw,
                BorderColor: text,
                Color: text,
                FocusStyle: Style{OutlineWidth: bw, OutlineColor: focus, OutlineOffset: 2.0},
                DisabledStyle: Style{Color: text},
            },
            TextEntry: Style{
                BorderWidth: bw,
                BorderColor: text,
                Color: text,
                PlaceholderColor: text,
                FocusStyle: Style{OutlineWidth: bw, OutlineColor: focus, OutlineOffset: 2.0},
            },
            TextEditor: Style{BorderWidth: bw, BorderColor: text, Color: text,},
        }
        result.SetColor("border", text)
        result.SetColor("input-border", text)
        result.SetColor("strong-border", text)
        result.SetColor("muted-text", text)
        result.SetColor("faint-text", text)
        result.SetColor("subtle-text", text)
        result.SetColor("disabled-text", text)
        result.SetColor("accent", accent)
        result.SetColor("on-accent", onAccent)
        result.SetColor("accent-hover", accentHover)
        result.SetColor("accent-pressed", accentPressed)
        result.SetColor("info", info)
        result.SetColor("success", success)
        result.SetColor("warning", warning)
        result.SetColor("danger", danger)
        result.SetColor("danger-fill", dangerFill)
        result.SetColor("danger-hover", dangerHover)
        result.SetColor("link", link)
        result.SetColor("focus", focus)
        result.SetMetric("border-width", bw)
        result.SetMetric("disabled-opacity", 1.0)
        result.SetMetric("high-contrast", 1.0)
        result.SetClass(
            "primary",
            Style{
                BackgroundColor: accent,
                BorderColor: accent,
                Color: onAccent,
                HoverStyle: Style{BackgroundColor: accentHover},
                ActiveStyle: Style{BackgroundColor: accentPressed, Color: onPressed},
            }
        )
        result.SetClass(
            "danger",
            Style{
                BackgroundColor: dangerFill,
                BorderColor: dangerFill,
                Color: onAccent,
                HoverStyle: Style{BackgroundColor: dangerHover},
            }
        )
        result.SetClass("card", Style{BorderWidth: bw, BorderColor: text})
        result.SetClass("panel", Style{BorderWidth: bw, BorderColor: text})
        result.SetClass("muted", Style{Color: text})
        if glossy {
            result.SetClass(
                "selected",
                Style{
                    BackgroundColor: accent,
                    Color: onAccent,
                    HoverStyle: Style{BackgroundColor: accentHover},
                    ActiveStyle: Style{BackgroundColor: accentPressed, Color: onPressed}
                }
            )
            if let button = result.Button {
                clearGradient(button)
                button.DisabledStyle = Style{
                    BackgroundColor: field,
                    Color: text,
                    BorderColor: text,
                    BorderStyle: BorderStyle.Dashed,
                    BoxShadows: []BoxShadow{},
                    Opacity: 1.0,
                }
            }
            for name in[]string{"primary", "selected", "danger"} {
                clearGradient(result.Classes[name])
            }
        }
        if let darkVariant = theme.Dark {
            result.Dark = WithHighContrast(darkVariant)
        }
        return result
    }

    internal func BuildFromSpec(s PaletteSpec) Theme {
        let zero = Color{}
        let stroke = s.UseSubtleControlStroke ? s.Border: s.InputBorder
        let scrollThumbColor = s.Scrollbar == zero ? s.MutedText.WithOpacity(0.5): s.Scrollbar
        let scrollHoverColor = s.Scrollbar == zero ? s.Accent: s.Scrollbar
        let scrollbar = Goo
            .Scrollbar{
            Thickness: s.ScrollbarThickness,
            Radius: 3.0,
            HitThickness: 12.0,
            Inset: 2.0,
            MinThumbLength: 24.0,
            HideDelay: TimeSpan.FromMilliseconds(1000.0),
            FadeDuration: TimeSpan.FromMilliseconds(250.0),
            ReserveSpace: false,
            TrackColor: Color.Transparent,
            ThumbColor: scrollThumbColor,
            ThumbHoverColor: scrollHoverColor,
            ThumbActiveColor: scrollHoverColor,
        }

        let focusStyle = Style{
            OutlineWidth: Math.Max(1.0, s.FocusRingWidth),
            OutlineColor: s.Focus,
            OutlineOffset: s.FocusRingOffset,
        }

        let buttonStyle = Style{
            Height: s.ControlHeight,
            MinWidth: s.ControlMinWidth,
            Padding: Edges{Left: s.ControlPadding, Right: s.ControlPadding},
            BackgroundColor: s.Raised,
            Color: s.Text,
            BorderWidth: s.BorderWidth,
            BorderColor: stroke,
            BorderRadius: s.ControlRadius,
            FontSize: s.FontSize,
            FontWeight: s.LabelFontWeight,
            HoverStyle: Style{BackgroundColor: s.Hover},
            ActiveStyle: Style{BackgroundColor: s.Pressed},
            FocusStyle: focusStyle,
            DisabledStyle: Style{BackgroundColor: s.Panel, Color: s.DisabledText},
            TransitionDuration: TimeSpan.FromMilliseconds(s.TransitionMs),
            TransitionEasing: Easing.EaseOut,
        }
        if let cs = s.ControlShadows {
            if cs.Length > 0 {
                buttonStyle.BoxShadows = cs
            }
        }

        let entryStyle = Style{
            Height: s.ControlHeight,
            Padding: Edges{Left: s.ControlPadding, Right: s.ControlPadding},
            BackgroundColor: s.Field,
            Color: s.Text,
            PlaceholderColor: s.Placeholder == zero ? s.MutedText: s.Placeholder,
            SelectionColor: s.Accent.WithOpacity(0.28),
            CaretColor: s.Accent,
            BorderWidth: s.BorderWidth,
            BorderColor: stroke,
            BorderRadius: s.ControlRadius,
            FontSize: s.FontSize,
            HoverStyle: Style{BorderColor: s.StrongBorder},
            FocusStyle: focusStyle,
            DisabledStyle: Style{BackgroundColor: s.Sunken, Color: s.DisabledText, BorderColor: s.InputBorder},
            TransitionDuration: TimeSpan.FromMilliseconds(s.TransitionMs),
            TransitionEasing: Easing.EaseOut,
        }
        if let fs = s.FieldShadows {
            if fs.Length > 0 {
                entryStyle.BoxShadows = fs
            }
        }

        let editorStyle = Style{
            BackgroundColor: s.Field,
            Color: s.Text,
            PlaceholderColor: s.Placeholder == zero ? s.MutedText: s.Placeholder,
            SelectionColor: s.Accent.WithOpacity(0.28),
            CaretColor: s.Accent,
            LineNumberColor: s.FaintText,
            CurrentLineColor: s.Hover.WithOpacity(0.4),
            BorderWidth: s.BorderWidth,
            BorderColor: stroke,
            BorderRadius: s.ControlRadius,
            FontFamily: s.MonoFontFamily,
            FontSize: s.FontSize,
            FocusStyle: focusStyle,
        }

        let theme = Theme{
            BackgroundColor: s.Canvas,
            Color: s.Text,
            FontSize: s.FontSize,
            FontWeight: s.FontWeight,
            LineHeight: s.LineHeight,
            PlaceholderColor: s.Placeholder == zero ? s.MutedText: s.Placeholder,
            SelectionColor: s.Accent.WithOpacity(0.28),
            CaretColor: s.Accent,
            Scrollbar: scrollbar,
            Fonts: BundledFonts(),
            Button: buttonStyle,
            TextEntry: entryStyle,
            TextEditor: editorStyle,
            Portal: Style{Scrim: s.Backdrop},
        }
        if !String.IsNullOrEmpty(s.FontFamily) {
            theme.FontFamily = s.FontFamily
        }

        let cardStyle = Style{
            BackgroundColor: s.Panel,
            BorderWidth: s.BorderWidth,
            BorderColor: s.Border,
            BorderRadius: s.PanelRadius,
            Padding: s.PanelPadding,
        }
        if let ps = s.PanelShadows {
            if ps.Length > 0 {
                cardStyle.BoxShadows = ps
            }
        }

        let overlayStyle = Style{
            BackgroundColor: s.Overlay,
            BorderWidth: s.BorderWidth,
            BorderColor: s.Border,
            BorderRadius: s.PanelRadius,
        }
        if let os = s.OverlayShadows {
            if os.Length > 0 {
                overlayStyle.BoxShadows = os
            }
        }

        theme.SetClass(
            "primary",
            Style{
                BackgroundColor: s.Accent,
                BorderColor: s.Accent,
                Color: s.OnAccent,
                HoverStyle: Style{BackgroundColor: s.AccentHover},
                ActiveStyle: Style{BackgroundColor: s.AccentPressed},
            }
        )
        theme.SetClass(
            "outline",
            Style{
                BackgroundColor: Color.Transparent,
                BorderColor: stroke,
                DisabledStyle: Style{BackgroundColor: Color.Transparent, Color: s.DisabledText},
            }
        )
        theme.SetClass(
            "ghost",
            Style{
                BackgroundColor: Color.Transparent,
                BorderColor: Color.Transparent,
                DisabledStyle: Style{BackgroundColor: Color.Transparent, Color: s.DisabledText},
            }
        )
        theme.SetClass("subtle", Style{BackgroundColor: s.Sunken, BorderColor: Color.Transparent,})
        theme.SetClass(
            "link",
            Style{BackgroundColor: Color.Transparent, BorderColor: Color.Transparent, Color: s.Link,}
        )
        theme.SetClass(
            "danger",
            Style{
                BackgroundColor: s.DangerFill,
                BorderColor: s.DangerFill,
                Color: s.OnAccent,
                HoverStyle: Style{BackgroundColor: s.DangerHover},
                ActiveStyle: Style{BackgroundColor: s.DangerFill},
            }
        )
        theme.SetClass("card", cardStyle)
        theme.SetClass(
            "panel",
            Style{BackgroundColor: s.Panel, BorderWidth: s.BorderWidth, BorderColor: s.Border, BorderRadius: 0.0,}
        )
        theme.SetClass(
            "well",
            Style{
                BackgroundColor: s.Sunken,
                BorderWidth: s.BorderWidth,
                BorderColor: s.Border,
                BorderRadius: s.PanelRadius,
            }
        )
        theme.SetClass("overlay", overlayStyle)
        theme.SetClass(
            "row",
            Style{
                BackgroundColor: Color.Transparent,
                HoverStyle: Style{BackgroundColor: s.Hover},
                ActiveStyle: Style{BackgroundColor: s.Pressed},
            }
        )
        theme.SetClass(
            "selected",
            Style{
                BackgroundColor: s.AccentSelectedClass ? s.Accent: s.HoverSelectedClass ? s.Hover: s.Active,
                Color: s.AccentSelectedClass ? s.OnAccent: s.Text,
            }
        )
        theme.SetClass("muted", Style{Color: s.MutedText})
        theme.SetClass("code", Style{FontFamily: s.MonoFontFamily})
        theme.SetClass("info", Style{BackgroundColor: s.InfoFill, BorderColor: s.Info, Color: s.Info})
        theme.SetClass("success", Style{BackgroundColor: s.SuccessFill, BorderColor: s.Success, Color: s.Success})
        theme.SetClass("warning", Style{BackgroundColor: s.WarningFill, BorderColor: s.Warning, Color: s.Warning})

        theme.SetColor("canvas", s.Canvas)
        theme.SetColor("panel", s.Panel)
        theme.SetColor("raised", s.Raised)
        theme.SetColor("overlay", s.Overlay)
        theme.SetColor("field", s.Field)
        theme.SetColor("sunken", s.Sunken)
        theme.SetColor("hover", s.Hover)
        theme.SetColor("pressed", s.Pressed)
        theme.SetColor("active", s.Active)
        theme.SetColor("border", s.Border)
        theme.SetColor("input-border", s.InputBorder)
        theme.SetColor("strong-border", s.StrongBorder)
        theme.SetColor("text", s.Text)
        theme.SetColor("muted-text", s.MutedText)
        theme.SetColor("placeholder", s.Placeholder == zero ? s.MutedText: s.Placeholder)
        theme.SetColor("faint-text", s.FaintText)
        theme.SetColor("subtle-text", s.SubtleText)
        theme.SetColor("disabled-text", s.DisabledText)
        theme.SetColor("accent", s.Accent)
        theme.SetColor("on-accent", s.OnAccent)
        theme.SetColor("accent-hover", s.AccentHover)
        theme.SetColor("accent-pressed", s.AccentPressed)
        theme.SetColor("focus", s.Focus)
        theme.SetColor("link", s.Link)
        theme.SetColor("info", s.Info)
        theme.SetColor("info-fill", s.InfoFill)
        theme.SetColor("success", s.Success)
        theme.SetColor("success-fill", s.SuccessFill)
        theme.SetColor("warning", s.Warning)
        theme.SetColor("warning-fill", s.WarningFill)
        theme.SetColor("danger", s.Danger)
        theme.SetColor("danger-fill", s.DangerFill)
        theme.SetColor("danger-hover", s.DangerHover)
        theme.SetColor("danger-quiet", s.DangerQuiet)
        theme.SetColor("backdrop", s.Backdrop)
        if s.Scrollbar != zero {
            theme.SetColor("scrollbar", s.Scrollbar)
        }

        if s.SyntaxKeyword != zero {
            theme.SetColor("syntax-keyword", s.SyntaxKeyword)
            theme.SetColor("syntax-string", s.SyntaxString)
            theme.SetColor("syntax-number", s.SyntaxNumber)
            theme.SetColor("syntax-comment", s.SyntaxComment)
            theme.SetColor("syntax-function", s.SyntaxFunction)
            theme.SetColor("syntax-type", s.SyntaxType)
            theme.SetColor("syntax-punctuation", s.SyntaxPunctuation)
        }
        if s.DiffAdded != zero {
            theme.SetColor("diff-added", s.DiffAdded)
            theme.SetColor("diff-removed", s.DiffRemoved)
            theme.SetColor("diff-changed", s.DiffChanged)
            theme.SetColor("diff-added-fill", s.DiffAddedFill)
            theme.SetColor("diff-removed-fill", s.DiffRemovedFill)
            theme.SetColor("diff-changed-fill", s.DiffChangedFill)
        }

        theme.SetMetric("spacing", s.Spacing)
        theme.SetMetric("control-height", s.ControlHeight)
        theme.SetMetric("control-min-width", s.ControlMinWidth)
        theme.SetMetric("control-padding", s.ControlPadding)
        theme.SetMetric("control-gap", s.ControlGap)
        theme.SetMetric("panel-padding", s.PanelPadding)
        theme.SetMetric("control-radius", s.ControlRadius)
        theme.SetMetric("panel-radius", s.PanelRadius)
        theme.SetMetric("radius-sm", s.RadiusSm)
        theme.SetMetric("radius-md", s.RadiusMd)
        theme.SetMetric("radius-lg", s.RadiusLg)
        theme.SetMetric("radius-xl", s.RadiusXl)
        theme.SetMetric("border-width", s.BorderWidth)
        theme.SetMetric("focus-ring-width", s.FocusRingWidth)
        theme.SetMetric("focus-ring-offset", s.FocusRingOffset)
        theme.SetMetric("disabled-opacity", s.DisabledOpacity)
        theme.SetMetric("transition-ms", s.TransitionMs)
        theme.SetMetric("motion-fast-ms", s.MotionFastMs)
        theme.SetMetric("motion-normal-ms", s.MotionNormalMs)
        theme.SetMetric("motion-slow-ms", s.MotionSlowMs)
        theme.SetMetric("spinner-period-ms", s.SpinnerPeriodMs)
        theme.SetMetric("overlay-blur", s.OverlayBlur)
        theme.SetMetric("font-size", s.FontSize)
        theme.SetMetric("line-height", s.LineHeight)
        theme.SetMetric("caption-font-size", s.CaptionFontSize)
        theme.SetMetric("label-font-size", s.LabelFontSize)
        theme.SetMetric("label-font-weight", float64(s.LabelFontWeight))
        theme.SetMetric("heading-font-size", s.HeadingFontSize)
        theme.SetMetric("heading-font-weight", float64(s.HeadingFontWeight))
        return theme
    }

    internal func LinearSrgb(channel float64) float64 ->
    channel <= 0.04045 ? channel / 12.92: Math.Pow((channel + 0.055) / 1.055, 2.4)

    internal func Luminance(red float64, green float64, blue float64) float64 ->
    0.2126 * LinearSrgb(red) + 0.7152 * LinearSrgb(green) + 0.0722 * LinearSrgb(blue)

    internal func ColorLuminance(color Color) float64 ->
    Luminance(float64(color.R) / 255.0, float64(color.G) / 255.0, float64(color.B) / 255.0)

    internal func Contrast(first Color, second Color) float64 {
        let x = ColorLuminance(first) + 0.05
        let y = ColorLuminance(second) + 0.05
        return Math.Max(x, y) / Math.Min(x, y)
    }

    internal func Mix(color Color, target Color, amount float64) Color {
        let r = int32(Math.Round(float64(color.R) + (float64(target.R) - float64(color.R)) * amount))
        let g = int32(Math.Round(float64(color.G) + (float64(target.G) - float64(color.G)) * amount))
        let b = int32(Math.Round(float64(color.B) + (float64(target.B) - float64(color.B)) * amount))
        return Color.Rgba(r, g, b, int32(color.A))
    }

    internal func Legible(color Color, target Color, other Color, ratio float64) Color {
        for percent in 0 ... 101 {
            let value = Mix(color, target, float64(percent) / 100.0)
            if Contrast(value, other) >= ratio {
                return value
            }
        }
        return target
    }

    internal func GlassAlpha(tint Color, textColor Color) float64 {
        let text = ColorLuminance(textColor)
        let tr = float64(tint.R) / 255.0
        let tg = float64(tint.G) / 255.0
        let tb = float64(tint.B) / 255.0
        for percent in 0 ... 101 {
            let alpha = float64(percent) / 100.0
            var legible = true
            for backdrop in[]float64{0.0, 1.0} {
                let rest = (1.0 - alpha) * backdrop
                let surface = Luminance(alpha * tr + rest, alpha * tg + rest, alpha * tb + rest)
                legible = legible && (Math.Max(text, surface) + 0.05) / (Math.Min(text, surface) + 0.05) >= 4.5
            }
            if legible {
                return alpha
            }
        }
        return 1.0
    }
}
