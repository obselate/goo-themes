package Goo.Themes

import Goo

public partial class Themes {
  shared {
    internal func BoneSpec() PaletteSpec -> InkSpec() with{
      Dark = false,
      Canvas = Color.Parse("#f3f3f1"),
      Panel = Color.Parse("#fafaf9"),
      Raised = Color.Parse("#ffffff"),
      Overlay = Color.Parse("#ffffff"),
      Field = Color.Parse("#ffffff"),
      Hover = Color.Parse("#e8e8e5"),
      Pressed = Color.Parse("#dededa"),
      Border = Color.Parse("#cbcbc6"),
      InputBorder = Color.Parse("#83868d"),
      StrongBorder = Color.Parse("#6a6d75"),
      Text = Color.Parse("#17181c"),
      MutedText = Color.Parse("#4b4e57"),
      Placeholder = Color.Parse("#4b4e57"),
      FaintText = Color.Parse("#61646d"),
      SubtleText = Color.Parse("#4b4e57"),
      DisabledText = Color.Parse("#9a9ca3"),
      AccentHover = Color.Parse("#2a5dcc"),
      AccentPressed = Color.Parse("#244fae"),
      Info = Color.Parse("#2456c4"),
      InfoFill = Color.Parse("#e6eefc"),
      Success = Color.Parse("#21703f"),
      SuccessFill = Color.Parse("#e3f2e8"),
      Warning = Color.Parse("#8a5a00"),
      WarningFill = Color.Parse("#f8eedb"),
      Danger = Color.Parse("#b8322a"),
      DangerHover = Color.Parse("#b0322b"),
      DangerQuiet = Color.Parse("#fbe6e3"),
      Sunken = Color.Parse("#ebebe7"),
      Active = Color.Parse("#e4ecfc"),
      Link = Color.Parse("#2456c4"),
      Focus = Color.Parse("#2456c4"),
      PanelShadows = []BoxShadow{
        BoxShadow{ OffsetY: 1.0, Color: Color.Rgba(16, 18, 24, 15) },
        BoxShadow{ OffsetY: 1.0, Blur: 3.0, Color: Color.Rgba(16, 18, 24, 20) },
        BoxShadow{ OffsetY: 10.0, Blur: 30.0, Color: Color.Rgba(16, 18, 24, 20) },
      },
      OverlayShadows = []BoxShadow{
        BoxShadow{ OffsetY: 16.0, Blur: 40.0, Color: Color.Rgba(16, 18, 24, 46) },
        BoxShadow{ OffsetY: 2.0, Blur: 6.0, Color: Color.Rgba(16, 18, 24, 31) },
      },
      ControlShadows = []BoxShadow{
        BoxShadow{ OffsetY: 1.0, Color: Color.Rgba(16, 18, 24, 71) },
        BoxShadow{ Inset: true, OffsetY: -1.0, Color: Color.Rgba(16, 18, 24, 15) },
        BoxShadow{ OffsetY: 3.0, Blur: 8.0, Color: Color.Rgba(16, 18, 24, 26) },
      },
      FieldShadows = []BoxShadow{
        BoxShadow{ Inset: true, OffsetY: 2.0, Blur: 4.0, Color: Color.Rgba(16, 18, 24, 41) },
      },
      Series = []Color{
        Color.Parse("#245b91"), Color.Parse("#30672a"), Color.Parse("#805019"), Color.Parse("#71468c"),
        Color.Parse("#a43723"), Color.Parse("#19666c"), Color.Parse("#933f68"), Color.Parse("#62651d"),
      },
      ColorBlind = []Color{
        Color.Parse("#986800"), Color.Parse("#24769c"), Color.Parse("#007450"), Color.Parse("#777000"),
        Color.Parse("#0072b2"), Color.Parse("#b64d00"), Color.Parse("#9b4d79"), Color.Parse("#090b10"),
      },
      SyntaxKeyword = Color.Parse("#71468c"),
      SyntaxString = Color.Parse("#30672a"),
      SyntaxNumber = Color.Parse("#805019"),
      SyntaxComment = Color.Parse("#5e6676"),
      SyntaxFunction = Color.Parse("#245b91"),
      SyntaxType = Color.Parse("#19666c"),
      SyntaxPunctuation = Color.Parse("#4a5161"),
      DiffAdded = Color.Parse("#30672a"),
      DiffRemoved = Color.Parse("#a43723"),
      DiffChanged = Color.Parse("#805019"),
      DiffAddedFill = Color.Parse("#e3f2e8"),
      DiffRemovedFill = Color.Parse("#fbe6e3"),
      DiffChangedFill = Color.Parse("#f8eedb"),
    }

    /// Adaptive default theme pairing Bone in light mode with Ink in dark mode.
    public prop Default Theme {
      get {
        let light = BuildFromSpec(BoneSpec() with{ FontFamily = "", HeadingFontFamily = "", MonoFontFamily = "monospace" })
        let dark = BuildFromSpec(InkSpec() with{ FontFamily = "", HeadingFontFamily = "", MonoFontFamily = "monospace" })
        dark.HighContrast = WithHighContrast(dark)
        light.Dark = dark
        light.HighContrast = WithHighContrast(light)
        return light
      }
    }

    /// Light Bone palette with high-contrast semantic text colors for light surfaces.
    public prop Bone Theme {
      get {
        let theme = BuildFromSpec(BoneSpec())
        theme.HighContrast = WithHighContrast(theme)
        return theme
      }
    }

    /// Light Bone palette with translucent glass chrome over the native window material.
    public prop BoneGlass Theme {
      get -> WithGlass(Bone)
    }
  }
}
