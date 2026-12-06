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
  var FontFamily string = ""
  var HeadingFontFamily string = ""
  var MonoFontFamily string = "monospace"
  var FontSize float64 = 14.0
  var FontWeight int32 = 400
  var LineHeight float64 = 1.4
  var LabelFontSize float64 = 12.0
  var LabelFontWeight int32 = 500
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
  var OverlayBlur float64 = 24.0
  var RowInset float64 = 0.0
  var Controls float64 = 0.0
  var Selection float64 = 0.0
  var PanelShadows []?BoxShadow
  var OverlayShadows []?BoxShadow
  var ControlShadows []?BoxShadow
  var FieldShadows []?BoxShadow
  var Series []?Color
  var ColorBlind []?Color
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
public partial class Themes {
  shared {
    /// Returns a glass variant of a theme with translucent window chrome and native backdrop blur.
    /// @param theme The source theme to adapt for native backdrop blur.
    /// @returns A new Theme configured with window blur and translucent overlay surfaces.
    public func WithGlass(theme Theme) Theme {
      if Object.ReferenceEquals(theme, nil) { throw ArgumentNullException("theme") }
      let canvas = theme.TryGetBackgroundColor(out var bg) ? bg : Color.Parse("#f3f3f1")
      let fg = theme.TryGetTextColor(out var text) ? text : Color.Parse("#17181c")
      let muted = theme.TryGetColor("muted-text", out var m) ? m : fg
      let overlay = theme.TryGetColor("overlay", out var ov) ? ov : canvas
      let panelRadius = theme.TryGetMetric("panel-radius", out var pr) ? pr : 10.0
      let spacing = theme.TryGetMetric("spacing", out var sp) ? sp : 4.0
      let dark = Luminance(fg.R, fg.G, fg.B) > Luminance(canvas.R, canvas.G, canvas.B)
      let alpha = OperatingSystem.IsWindows() || OperatingSystem.IsMacOS() ? 0.0 : GlassAlpha(canvas, muted)
      let glassBg = canvas.WithAlpha(alpha)
      let highlight = Color.White.WithAlpha(dark ? 0.1 : 0.6)
      let hairline = Color.Black.WithAlpha(dark ? 0.55 : 0.14)
      let result = Theme{
        BasedOn: theme,
        BackgroundColor: glassBg,
        Transparent: true,
        FrameTheme: dark ? SystemTheme.Dark : SystemTheme.Light,
        Backdrop: WindowBackdrop.Blur,
        BackdropFallbackColor: canvas.WithAlpha(1.0),
        WindowsBackdrop: WindowsBackdropOptions{ Material: WindowsBackdropMaterial.MicaAlt },
        MacOSBackdrop: MacOSBackdropOptions{ Material: MacOSBackdropMaterial.Sidebar },
        WaylandBackdrop: WaylandBackdropOptions{ CornerRadius: panelRadius },
      }
      result.SetColor("glass", glassBg)
      result.SetColor("overlay", overlay.WithAlpha(0.88))
      result.SetColor("highlight", highlight)
      result.SetColor("hairline", hairline)
      result.SetMetric("row-inset", spacing)
      result.SetClass("overlay", Style{
        BackgroundColor: overlay.WithAlpha(0.88),
        BackdropBlur: theme.TryGetMetric("overlay-blur", out var blur) ? blur : 24.0,
      })
      if let darkVariant = theme.Dark {
        result.Dark = WithGlass(darkVariant)
      }
      return result
    }

    /// Returns a high-contrast variant of a theme with strengthened text, borders, and focus outlines.
    /// @param theme The source theme to adapt for high contrast.
    /// @returns A new Theme with boosted contrast ratios for text, borders, and semantic accents.
    public func WithHighContrast(theme Theme) Theme {
      if Object.ReferenceEquals(theme, nil) { throw ArgumentNullException("theme") }
      let canvas = theme.TryGetBackgroundColor(out var bg) ? bg : Color.Parse("#f3f3f1")
      let text = theme.TryGetTextColor(out var fg) ? fg : Color.Parse("#17181c")
      let panel = theme.TryGetColor("panel", out var p) ? p : canvas
      let raised = theme.TryGetColor("raised", out var r) ? r : panel
      let overlay = theme.TryGetColor("overlay", out var ov) ? ov : panel
      let field = theme.TryGetColor("field", out var fl) ? fl : panel
      let hover = theme.TryGetColor("hover", out var hv) ? hv : raised
      let pressed = theme.TryGetColor("pressed", out var pr) ? pr : hover
      let sunken = theme.TryGetColor("sunken", out var sk) ? sk : canvas
      let active = theme.TryGetColor("active", out var ac) ? ac : hover
      var surface = canvas
      for color in []Color{ panel, raised, overlay, field, hover, pressed, sunken, active } {
        if color.A == 1.0F && Contrast(text, color) < Contrast(text, surface) {
          surface = color
        }
      }
      let baseAccent = theme.TryGetColor("accent", out var acc) ? acc : Color.Parse("#2f67e0")
      let accent = Legible(baseAccent, text, surface, 7.0)
      let onAccent = Legible(theme.TryGetColor("on-accent", out var oa) ? oa : canvas, canvas, accent, 7.0)
      let accentHover = Legible(theme.TryGetColor("accent-hover", out var ah) ? ah : accent, text, surface, 7.0)
      let accentPressed = Legible(theme.TryGetColor("accent-pressed", out var ap) ? ap : accent, text, surface, 7.0)
      let info = Legible(theme.TryGetColor("info", out var inf) ? inf : baseAccent, text, surface, 7.0)
      let success = Legible(theme.TryGetColor("success", out var suc) ? suc : Color.Parse("#21703f"), text, surface, 7.0)
      let warning = Legible(theme.TryGetColor("warning", out var wrn) ? wrn : Color.Parse("#8a5a00"), text, surface, 7.0)
      let danger = Legible(theme.TryGetColor("danger", out var dng) ? dng : Color.Parse("#b8322a"), text, surface, 7.0)
      let dangerFill = Legible(theme.TryGetColor("danger-fill", out var df) ? df : danger, text, surface, 7.0)
      let dangerHover = Legible(theme.TryGetColor("danger-hover", out var dh) ? dh : dangerFill, text, surface, 7.0)
      let link = Legible(theme.TryGetColor("link", out var lnk) ? lnk : accent, text, surface, 7.0)
      let focus = Legible(theme.TryGetColor("focus", out var fcs) ? fcs : accent, text, surface, 3.0)
      let bw = Math.Max(2.0, theme.TryGetMetric("border-width", out var oldBw) ? oldBw : 1.0)
      let result = Theme{
        BasedOn: theme,
        Button: Style{
          BorderWidth: bw,
          BorderColor: text,
          Color: text,
          FocusStyle: Style{ OutlineWidth: bw, OutlineColor: focus, OutlineOffset: 2.0 },
          DisabledStyle: Style{ Color: text },
        },
        TextEntry: Style{
          BorderWidth: bw,
          BorderColor: text,
          Color: text,
          PlaceholderColor: text,
          FocusStyle: Style{ OutlineWidth: bw, OutlineColor: focus, OutlineOffset: 2.0 },
        },
        TextEditor: Style{
          BorderWidth: bw,
          BorderColor: text,
          Color: text,
        },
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
      result.SetClass("primary", Style{
        BackgroundColor: accent,
        BorderColor: accent,
        Color: onAccent,
        HoverStyle: Style{ BackgroundColor: accentHover },
        ActiveStyle: Style{ BackgroundColor: accentPressed },
      })
      result.SetClass("danger", Style{
        BackgroundColor: dangerFill,
        BorderColor: dangerFill,
        Color: onAccent,
        HoverStyle: Style{ BackgroundColor: dangerHover },
      })
      result.SetClass("card", Style{ BorderWidth: bw, BorderColor: text })
      result.SetClass("panel", Style{ BorderWidth: bw, BorderColor: text })
      result.SetClass("muted", Style{ Color: text })
      return result
    }

    internal func BuildFromSpec(s PaletteSpec) Theme {
      let stroke = s.Controls > 0.5 ? s.Border : s.InputBorder
      let scrollThumbColor = s.Scrollbar == Color{} ? s.MutedText.WithAlpha(0.5) : s.Scrollbar
      let scrollHoverColor = s.Scrollbar == Color{} ? s.Accent : s.Scrollbar
      let scrollbar = Goo.Scrollbar{
        Thickness: s.Controls > 0.5 ? 2.0 : 6.0,
        HitThickness: 12.0,
        Inset: 2.0,
        MinThumbLength: 24.0,
        HideDelayMs: 1000.0,
        FadeMs: 250.0,
        ReserveSpace: false,
        Track: Container{ BackgroundColor: Color.Transparent },
        Thumb: Container{
          BackgroundColor: scrollThumbColor,
          BorderRadius: 3.0,
          HoverStyle: Style{ BackgroundColor: scrollHoverColor },
          ActiveStyle: Style{ BackgroundColor: scrollHoverColor },
        },
      }

      let focusStyle = Style{
        OutlineWidth: Math.Max(1.0, s.FocusRingWidth),
        OutlineColor: s.Focus,
        OutlineOffset: s.FocusRingOffset,
      }

      let buttonStyle = Style{
        Height: s.ControlHeight,
        MinWidth: s.ControlMinWidth,
        Padding: Edges{ Left: s.ControlPadding, Right: s.ControlPadding },
        BackgroundColor: s.Raised,
        Color: s.Text,
        BorderWidth: s.BorderWidth,
        BorderColor: stroke,
        BorderRadius: s.ControlRadius,
        FontSize: s.FontSize,
        FontWeight: s.LabelFontWeight,
        HoverStyle: Style{ BackgroundColor: s.Hover },
        ActiveStyle: Style{ BackgroundColor: s.Pressed },
        FocusStyle: focusStyle,
        DisabledStyle: Style{ BackgroundColor: s.Panel, Color: s.DisabledText },
        TransitionMs: s.TransitionMs,
        TransitionEasing: Easing.EaseOut,
      }
      if let cs = s.ControlShadows {
        if cs.Length > 0 { buttonStyle.BoxShadows = cs }
      }

      let entryStyle = Style{
        Height: s.ControlHeight,
        Padding: Edges{ Left: s.ControlPadding, Right: s.ControlPadding },
        BackgroundColor: s.Field,
        Color: s.Text,
        PlaceholderColor: s.Placeholder == Color{} ? s.MutedText : s.Placeholder,
        SelectionColor: s.Accent.WithAlpha(0.28),
        CaretColor: s.Accent,
        BorderWidth: s.BorderWidth,
        BorderColor: stroke,
        BorderRadius: s.ControlRadius,
        FontSize: s.FontSize,
        HoverStyle: Style{ BorderColor: s.StrongBorder },
        FocusStyle: focusStyle,
        DisabledStyle: Style{ BackgroundColor: s.Sunken, Color: s.DisabledText, BorderColor: s.InputBorder },
        TransitionMs: s.TransitionMs,
        TransitionEasing: Easing.EaseOut,
      }
      if let fs = s.FieldShadows {
        if fs.Length > 0 { entryStyle.BoxShadows = fs }
      }

      let editorStyle = Style{
        BackgroundColor: s.Field,
        Color: s.Text,
        PlaceholderColor: s.Placeholder == Color{} ? s.MutedText : s.Placeholder,
        SelectionColor: s.Accent.WithAlpha(0.28),
        CaretColor: s.Accent,
        LineNumberColor: s.FaintText,
        CurrentLineColor: s.Hover.WithAlpha(0.4),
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
        PlaceholderColor: s.Placeholder == Color{} ? s.MutedText : s.Placeholder,
        SelectionColor: s.Accent.WithAlpha(0.28),
        CaretColor: s.Accent,
        Scrollbar: scrollbar,
        FrameTheme: s.Dark ? SystemTheme.Dark : SystemTheme.Light,
        Button: buttonStyle,
        TextEntry: entryStyle,
        TextEditor: editorStyle,
        Portal: Style{ Scrim: s.Backdrop },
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
        if ps.Length > 0 { cardStyle.BoxShadows = ps }
      }

      let overlayStyle = Style{
        BackgroundColor: s.Overlay,
        BorderWidth: s.BorderWidth,
        BorderColor: s.Border,
        BorderRadius: s.PanelRadius,
      }
      if let os = s.OverlayShadows {
        if os.Length > 0 { overlayStyle.BoxShadows = os }
      }

      theme.SetClass("primary", Style{
        BackgroundColor: s.Accent,
        BorderColor: s.Accent,
        Color: s.OnAccent,
        HoverStyle: Style{ BackgroundColor: s.AccentHover },
        ActiveStyle: Style{ BackgroundColor: s.AccentPressed },
      })
      theme.SetClass("outline", Style{
        BackgroundColor: Color.Transparent,
        BorderColor: stroke,
        DisabledStyle: Style{ BackgroundColor: Color.Transparent, Color: s.DisabledText },
      })
      theme.SetClass("ghost", Style{
        BackgroundColor: Color.Transparent,
        BorderColor: Color.Transparent,
        DisabledStyle: Style{ BackgroundColor: Color.Transparent, Color: s.DisabledText },
      })
      theme.SetClass("subtle", Style{
        BackgroundColor: s.Sunken,
        BorderColor: Color.Transparent,
      })
      theme.SetClass("link", Style{
        BackgroundColor: Color.Transparent,
        BorderColor: Color.Transparent,
        Color: s.Link,
      })
      theme.SetClass("danger", Style{
        BackgroundColor: s.DangerFill,
        BorderColor: s.DangerFill,
        Color: s.OnAccent,
        HoverStyle: Style{ BackgroundColor: s.DangerHover },
        ActiveStyle: Style{ BackgroundColor: s.DangerFill },
      })
      theme.SetClass("card", cardStyle)
      theme.SetClass("panel", Style{
        BackgroundColor: s.Panel,
        BorderWidth: s.BorderWidth,
        BorderColor: s.Border,
        BorderRadius: 0.0,
      })
      theme.SetClass("well", Style{
        BackgroundColor: s.Sunken,
        BorderWidth: s.BorderWidth,
        BorderColor: s.Border,
        BorderRadius: s.PanelRadius,
      })
      theme.SetClass("overlay", overlayStyle)
      theme.SetClass("row", Style{
        BackgroundColor: Color.Transparent,
        HoverStyle: Style{ BackgroundColor: s.Hover },
        ActiveStyle: Style{ BackgroundColor: s.Pressed },
      })
      theme.SetClass("selected", Style{
        BackgroundColor: s.Selection > 1.5 ? s.Accent : s.Selection > 0.5 ? s.Hover : s.Active,
        Color: s.Selection > 1.5 ? s.OnAccent : s.Text,
      })
      theme.SetClass("muted", Style{ Color: s.MutedText })
      theme.SetClass("code", Style{ FontFamily: s.MonoFontFamily })
      theme.SetClass("info", Style{ BackgroundColor: s.InfoFill, BorderColor: s.Info, Color: s.Info })
      theme.SetClass("success", Style{ BackgroundColor: s.SuccessFill, BorderColor: s.Success, Color: s.Success })
      theme.SetClass("warning", Style{ BackgroundColor: s.WarningFill, BorderColor: s.Warning, Color: s.Warning })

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
      theme.SetColor("placeholder", s.Placeholder == Color{} ? s.MutedText : s.Placeholder)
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
      let zero = Color{}
      if s.Scrollbar != zero { theme.SetColor("scrollbar", s.Scrollbar) }

      if let series = s.Series {
        for i in 0 ... series.Length {
          theme.SetColor("series-" + i.ToString(), series[i])
        }
      }
      if let cb = s.ColorBlind {
        for i in 0 ... cb.Length {
          theme.SetColor("cb-" + i.ToString(), cb[i])
        }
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
      theme.SetMetric("overlay-blur", s.OverlayBlur)
      theme.SetMetric("row-inset", s.RowInset)
      theme.SetMetric("controls", s.Controls)
      theme.SetMetric("selection", s.Selection)
      theme.SetMetric("font-size", s.FontSize)
      theme.SetMetric("line-height", s.LineHeight)
      theme.SetMetric("label-font-size", s.LabelFontSize)
      theme.SetMetric("label-font-weight", float64(s.LabelFontWeight))
      return theme
    }

    internal func LinearSrgb(channel float64) float64 ->
      channel <= 0.04045 ? channel / 12.92 : Math.Pow((channel + 0.055) / 1.055, 2.4)

    internal func Luminance(red float64, green float64, blue float64) float64 ->
      0.2126 * LinearSrgb(red) + 0.7152 * LinearSrgb(green) + 0.0722 * LinearSrgb(blue)

    internal func Contrast(first Color, second Color) float64 {
      let x = Luminance(first.R, first.G, first.B) + 0.05
      let y = Luminance(second.R, second.G, second.B) + 0.05
      return Math.Max(x, y) / Math.Min(x, y)
    }

    internal func Mix(color Color, target Color, amount float32) Color -> Color.FromNormalized(
      color.R + (target.R - color.R) * amount,
      color.G + (target.G - color.G) * amount,
      color.B + (target.B - color.B) * amount,
      color.A
    )

    internal func Legible(color Color, target Color, other Color, ratio float64) Color {
      for percent in 0 ... 101 {
        let value = Mix(color, target, float32(percent) / 100.0F)
        if Contrast(value, other) >= ratio { return value }
      }
      return target
    }

    internal func GlassAlpha(tint Color, mutedText Color) float64 {
      let text = Luminance(mutedText.R, mutedText.G, mutedText.B)
      for percent in 0 ... 101 {
        let alpha = float64(percent) / 100.0
        var legible = true
        for backdrop in []float64{ 0.0, 1.0 } {
          let rest = (1.0 - alpha) * backdrop
          let surface = Luminance(alpha * tint.R + rest, alpha * tint.G + rest, alpha * tint.B + rest)
          legible = legible && (Math.Max(text, surface) + 0.05) / (Math.Min(text, surface) + 0.05) >= 4.5
        }
        if legible { return alpha }
      }
      return 1.0
    }
  }
}
