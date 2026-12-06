package Goo.Themes

import Goo

public partial class Themes {
  shared {
    internal func InkSpec() PaletteSpec -> PaletteSpec{
      Dark: true,
      Canvas: Color.Parse("#08090c"),
      Panel: Color.Parse("#16181e"),
      Raised: Color.Parse("#1f2229"),
      Overlay: Color.Parse("#22252e"),
      Field: Color.Parse("#040506"),
      Hover: Color.Parse("#2b2f39"),
      Pressed: Color.Parse("#25282f"),
      Border: Color.Parse("#3d424d"),
      InputBorder: Color.Parse("#747a8a"),
      StrongBorder: Color.Parse("#9097a5"),
      Text: Color.Parse("#f9f9fa"),
      MutedText: Color.Parse("#bfc4cd"),
      Placeholder: Color.Parse("#bfc4cd"),
      FaintText: Color.Parse("#989eaa"),
      SubtleText: Color.Parse("#bfc4cd"),
      DisabledText: Color.Parse("#666c7a"),
      Accent: Color.Parse("#2f67e0"),
      OnAccent: Color.Parse("#ffffff"),
      AccentHover: Color.Parse("#3a6ee6"),
      AccentPressed: Color.Parse("#2858c4"),
      Info: Color.Parse("#95baff"),
      InfoFill: Color.Parse("#15213a"),
      Success: Color.Parse("#77d79c"),
      SuccessFill: Color.Parse("#11281d"),
      Warning: Color.Parse("#f2c16e"),
      WarningFill: Color.Parse("#2b2213"),
      Danger: Color.Parse("#ff9487"),
      DangerFill: Color.Parse("#c93a32"),
      DangerHover: Color.Parse("#ce3f37"),
      DangerQuiet: Color.Parse("#33191b"),
      Sunken: Color.Parse("#1e2026"),
      Active: Color.Parse("#1b2a45"),
      Link: Color.Parse("#9cbdff"),
      Focus: Color.Parse("#89afff"),
      FontFamily: "Vend Sans",
      HeadingFontFamily: "Vend Sans",
      MonoFontFamily: "JetBrains Mono",
      FontSize: 14.0,
      FontWeight: 400,
      LineHeight: 1.43,
      LabelFontSize: 13.0,
      ControlHeight: 32.0,
      ControlRadius: 6.0,
      PanelRadius: 10.0,
      BorderWidth: 1.0,
      Spacing: 4.0,
      PanelShadows: []BoxShadow{
        BoxShadow{ Inset: true, OffsetY: 1.0, Color: Color.White.WithAlpha(0.10) },
        BoxShadow{ OffsetY: 1.0, Blur: 3.0, Color: Color.Black.WithAlpha(0.60) },
      },
      OverlayShadows: []BoxShadow{
        BoxShadow{ Inset: true, OffsetY: 1.0, Color: Color.White.WithAlpha(0.12) },
        BoxShadow{ OffsetY: 16.0, Blur: 40.0, Color: Color.Black.WithAlpha(0.70) },
        BoxShadow{ OffsetY: 2.0, Blur: 6.0, Color: Color.Black.WithAlpha(0.50) },
      },
      ControlShadows: []BoxShadow{
        BoxShadow{ Inset: true, OffsetY: 1.0, Color: Color.White.WithAlpha(0.20) },
        BoxShadow{ Inset: true, OffsetY: -1.0, Color: Color.Black.WithAlpha(0.35) },
        BoxShadow{ OffsetY: 1.0, Blur: 2.0, Color: Color.Black.WithAlpha(0.80) },
      },
      FieldShadows: []BoxShadow{
        BoxShadow{ Inset: true, OffsetY: 2.0, Blur: 4.0, Color: Color.Black.WithAlpha(0.80) },
      },
      Series: []Color{
        Color.Parse("#6fa6de"), Color.Parse("#6cbc5f"), Color.Parse("#f9a238"), Color.Parse("#bd95dc"),
        Color.Parse("#ef6a4d"), Color.Parse("#58bdc3"), Color.Parse("#df89ae"), Color.Parse("#b9bd70"),
      },
      ColorBlind: []Color{
        Color.Parse("#e69f00"), Color.Parse("#56b4e9"), Color.Parse("#009e73"), Color.Parse("#f0e442"),
        Color.Parse("#0072b2"), Color.Parse("#d55e00"), Color.Parse("#cc79a7"), Color.Parse("#eeeeee"),
      },
      SyntaxKeyword: Color.Parse("#bd95dc"),
      SyntaxString: Color.Parse("#6cbc5f"),
      SyntaxNumber: Color.Parse("#f9a238"),
      SyntaxComment: Color.Parse("#9099a8"),
      SyntaxFunction: Color.Parse("#6fa6de"),
      SyntaxType: Color.Parse("#58bdc3"),
      SyntaxPunctuation: Color.Parse("#b8bfc9"),
      DiffAdded: Color.Parse("#6cbc5f"),
      DiffRemoved: Color.Parse("#ef6a4d"),
      DiffChanged: Color.Parse("#f9a238"),
      DiffAddedFill: Color.Parse("#11281d"),
      DiffRemovedFill: Color.Parse("#33191b"),
      DiffChangedFill: Color.Parse("#2b2213"),
    }

    /// Dark Ink palette. Each access returns an independent mutable Theme instance.
    public prop Ink Theme {
      get {
        let theme = BuildFromSpec(InkSpec())
        theme.HighContrast = WithHighContrast(theme)
        return theme
      }
    }

    /// Dark Ink palette with translucent glass chrome over the native window material.
    public prop InkGlass Theme {
      get -> WithGlass(Ink)
    }
  }
}
