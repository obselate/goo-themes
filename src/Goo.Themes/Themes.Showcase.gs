package Goo.Themes

import Goo

public partial class Themes {
  shared {
    /// Warm editorial Paper theme with matching dark variant.
    public prop Paper Theme {
      get {
        let lightSpec = BoneSpec() with{
          Canvas = Color.Rgb(245, 242, 236),
          Panel = Color.Rgb(255, 254, 251),
          Raised = Color.Rgb(255, 253, 249),
          Overlay = Color.Rgb(255, 254, 251),
          Field = Color.White,
          Hover = Color.Rgb(242, 237, 229),
          Pressed = Color.Rgb(232, 225, 214),
          Sunken = Color.Rgb(247, 244, 238),
          Border = Color.Rgb(224, 218, 208),
          InputBorder = Color.Rgb(210, 204, 194),
          StrongBorder = Color.Rgb(166, 158, 146),
          Text = Color.Rgb(28, 30, 36),
          MutedText = Color.Rgb(112, 108, 102),
          Placeholder = Color.Rgb(132, 126, 118),
          FaintText = Color.Rgb(132, 126, 118),
          SubtleText = Color.Rgb(112, 108, 102),
          Accent = Color.Rgb(198, 82, 50),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(182, 72, 42),
          AccentPressed = Color.Rgb(164, 62, 34),
          Success = Color.Rgb(46, 138, 86),
          Warning = Color.Rgb(196, 132, 34),
          Focus = Color.Rgb(198, 82, 50),
          Link = Color.Rgb(198, 82, 50),
          Backdrop = Color.Rgb(26, 22, 18).WithAlpha(0.46),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 8.0,
          PanelRadius = 18.0,
        }
        let darkSpec = InkSpec() with{
          Canvas = Color.Rgb(18, 20, 24),
          Panel = Color.Rgb(26, 29, 36),
          Raised = Color.Rgb(36, 40, 48),
          Overlay = Color.Rgb(26, 29, 36),
          Field = Color.Rgb(24, 27, 34),
          Hover = Color.Rgb(48, 54, 64),
          Pressed = Color.Rgb(58, 66, 78),
          Sunken = Color.Rgb(34, 38, 46),
          Border = Color.Rgb(50, 56, 68),
          InputBorder = Color.Rgb(60, 66, 78),
          StrongBorder = Color.Rgb(90, 98, 112),
          Text = Color.Rgb(236, 238, 242),
          MutedText = Color.Rgb(154, 162, 178),
          Placeholder = Color.Rgb(138, 146, 162),
          FaintText = Color.Rgb(138, 146, 162),
          SubtleText = Color.Rgb(154, 162, 178),
          Accent = Color.Rgb(224, 102, 70),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(236, 118, 86),
          AccentPressed = Color.Rgb(204, 88, 58),
          Success = Color.Rgb(94, 198, 140),
          Warning = Color.Rgb(242, 190, 92),
          Focus = Color.Rgb(238, 126, 94),
          Link = Color.Rgb(238, 126, 94),
          Backdrop = Color.Rgb(8, 10, 14).WithAlpha(0.68),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 8.0,
          PanelRadius = 18.0,
        }
        let light = BuildFromSpec(lightSpec)
        let dark = BuildFromSpec(darkSpec)
        dark.HighContrast = WithHighContrast(dark)
        light.Dark = dark
        light.HighContrast = WithHighContrast(light)
        return light
      }
    }

    /// Cool slate Nordic theme with matching dark variant.
    public prop Nordic Theme {
      get {
        let lightSpec = BoneSpec() with{
          Canvas = Color.Rgb(232, 240, 246),
          Panel = Color.Rgb(250, 252, 255),
          Raised = Color.Rgb(246, 250, 253),
          Overlay = Color.Rgb(250, 252, 255),
          Field = Color.White,
          Hover = Color.Rgb(230, 240, 248),
          Pressed = Color.Rgb(218, 232, 242),
          Sunken = Color.Rgb(238, 245, 250),
          Border = Color.Rgb(196, 212, 226),
          InputBorder = Color.Rgb(182, 204, 220),
          StrongBorder = Color.Rgb(134, 164, 186),
          Text = Color.Rgb(20, 36, 50),
          MutedText = Color.Rgb(86, 112, 134),
          Placeholder = Color.Rgb(112, 136, 156),
          FaintText = Color.Rgb(112, 136, 156),
          SubtleText = Color.Rgb(86, 112, 134),
          Accent = Color.Rgb(24, 124, 144),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(18, 108, 126),
          AccentPressed = Color.Rgb(14, 92, 108),
          Success = Color.Rgb(38, 148, 116),
          Warning = Color.Rgb(204, 146, 46),
          Focus = Color.Rgb(24, 124, 144),
          Link = Color.Rgb(24, 124, 144),
          Backdrop = Color.Rgb(16, 32, 46).WithAlpha(0.45),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 10.0,
          PanelRadius = 20.0,
        }
        let darkSpec = InkSpec() with{
          Canvas = Color.Rgb(20, 28, 36),
          Panel = Color.Rgb(28, 39, 50),
          Raised = Color.Rgb(32, 44, 56),
          Overlay = Color.Rgb(28, 39, 50),
          Field = Color.Rgb(24, 34, 44),
          Hover = Color.Rgb(42, 58, 74),
          Pressed = Color.Rgb(50, 68, 86),
          Sunken = Color.Rgb(34, 48, 62),
          Border = Color.Rgb(52, 72, 90),
          InputBorder = Color.Rgb(62, 86, 106),
          StrongBorder = Color.Rgb(94, 124, 148),
          Text = Color.Rgb(226, 238, 246),
          MutedText = Color.Rgb(142, 168, 188),
          Placeholder = Color.Rgb(126, 152, 174),
          FaintText = Color.Rgb(126, 152, 174),
          SubtleText = Color.Rgb(142, 168, 188),
          Accent = Color.Rgb(42, 152, 166),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(58, 174, 188),
          AccentPressed = Color.Rgb(32, 130, 142),
          Success = Color.Rgb(106, 204, 164),
          Warning = Color.Rgb(234, 188, 108),
          Focus = Color.Rgb(98, 206, 214),
          Link = Color.Rgb(98, 206, 214),
          Backdrop = Color.Rgb(10, 18, 26).WithAlpha(0.66),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 10.0,
          PanelRadius = 20.0,
        }
        let light = BuildFromSpec(lightSpec)
        let dark = BuildFromSpec(darkSpec)
        dark.HighContrast = WithHighContrast(dark)
        light.Dark = dark
        light.HighContrast = WithHighContrast(light)
        return light
      }
    }

    /// High-contrast neon Cyber theme with crisp corners and glowing accents.
    public prop Cyber Theme {
      get {
        let darkSpec = InkSpec() with{
          Canvas = Color.Rgb(10, 11, 26),
          Panel = Color.Rgb(17, 19, 42),
          Raised = Color.Rgb(22, 24, 52),
          Overlay = Color.Rgb(17, 19, 42),
          Field = Color.Rgb(15, 17, 38),
          Hover = Color.Rgb(34, 38, 78),
          Pressed = Color.Rgb(44, 48, 96),
          Sunken = Color.Rgb(24, 26, 56),
          Border = Color.Rgb(76, 194, 238),
          InputBorder = Color.Rgb(138, 72, 232),
          StrongBorder = Color.Rgb(64, 206, 242),
          Text = Color.Rgb(236, 244, 255),
          MutedText = Color.Rgb(154, 166, 212),
          Placeholder = Color.Rgb(126, 134, 186),
          FaintText = Color.Rgb(126, 134, 186),
          SubtleText = Color.Rgb(154, 166, 212),
          Accent = Color.Rgb(228, 48, 168),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(244, 62, 182),
          AccentPressed = Color.Rgb(198, 36, 144),
          Success = Color.Rgb(58, 242, 184),
          Warning = Color.Rgb(255, 206, 64),
          Focus = Color.Rgb(62, 236, 255),
          Link = Color.Rgb(62, 236, 255),
          Backdrop = Color.Rgb(6, 4, 18).WithAlpha(0.72),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 4.0,
          PanelRadius = 10.0,
        }
        let lightSpec = BoneSpec() with{
          Canvas = Color.Rgb(242, 244, 255),
          Panel = Color.Rgb(252, 252, 255),
          Raised = Color.White,
          Overlay = Color.White,
          Field = Color.White,
          Hover = Color.Rgb(230, 234, 252),
          Pressed = Color.Rgb(216, 222, 248),
          Sunken = Color.Rgb(234, 237, 252),
          Border = Color.Rgb(166, 142, 224),
          InputBorder = Color.Rgb(126, 86, 208),
          StrongBorder = Color.Rgb(98, 56, 186),
          Text = Color.Rgb(18, 20, 44),
          MutedText = Color.Rgb(84, 92, 134),
          Placeholder = Color.Rgb(106, 114, 156),
          FaintText = Color.Rgb(106, 114, 156),
          SubtleText = Color.Rgb(84, 92, 134),
          Accent = Color.Rgb(196, 32, 140),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(172, 24, 122),
          AccentPressed = Color.Rgb(148, 18, 104),
          Focus = Color.Rgb(126, 66, 218),
          Link = Color.Rgb(126, 66, 218),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 4.0,
          PanelRadius = 10.0,
        }
        let dark = BuildFromSpec(darkSpec)
        let light = BuildFromSpec(lightSpec)
        dark.HighContrast = WithHighContrast(dark)
        light.Dark = dark
        light.HighContrast = WithHighContrast(light)
        return dark
      }
    }

    /// Botanical Emerald theme with matching light and dark variants.
    public prop Emerald Theme {
      get {
        let lightSpec = BoneSpec() with{
          Canvas = Color.Rgb(239, 244, 241),
          Panel = Color.Rgb(252, 254, 253),
          Raised = Color.White,
          Overlay = Color.Rgb(252, 254, 253),
          Field = Color.White,
          Hover = Color.Rgb(230, 246, 238),
          Pressed = Color.Rgb(216, 238, 228),
          Sunken = Color.Rgb(241, 247, 244),
          Border = Color.Rgb(200, 218, 210),
          InputBorder = Color.Rgb(126, 192, 164),
          StrongBorder = Color.Rgb(76, 152, 122),
          Text = Color.Rgb(22, 34, 30),
          MutedText = Color.Rgb(86, 108, 98),
          Placeholder = Color.Rgb(112, 128, 122),
          FaintText = Color.Rgb(112, 128, 122),
          SubtleText = Color.Rgb(86, 108, 98),
          Accent = Color.Rgb(18, 132, 92),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(14, 114, 78),
          AccentPressed = Color.Rgb(10, 96, 66),
          Success = Color.Rgb(26, 138, 98),
          Warning = Color.Rgb(202, 138, 32),
          Focus = Color.Rgb(18, 132, 92),
          Link = Color.Rgb(18, 132, 92),
          Backdrop = Color.Rgb(12, 28, 22).WithAlpha(0.45),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 6.0,
          PanelRadius = 18.0,
        }
        let darkSpec = InkSpec() with{
          Canvas = Color.Rgb(14, 24, 20),
          Panel = Color.Rgb(20, 34, 28),
          Raised = Color.Rgb(24, 42, 34),
          Overlay = Color.Rgb(20, 34, 28),
          Field = Color.Rgb(18, 32, 26),
          Hover = Color.Rgb(32, 56, 46),
          Pressed = Color.Rgb(40, 68, 56),
          Sunken = Color.Rgb(26, 44, 36),
          Border = Color.Rgb(42, 82, 66),
          InputBorder = Color.Rgb(48, 96, 76),
          StrongBorder = Color.Rgb(72, 138, 110),
          Text = Color.Rgb(226, 244, 236),
          MutedText = Color.Rgb(142, 178, 164),
          Placeholder = Color.Rgb(126, 164, 148),
          FaintText = Color.Rgb(126, 164, 148),
          SubtleText = Color.Rgb(142, 178, 164),
          Accent = Color.Rgb(26, 152, 106),
          OnAccent = Color.White,
          AccentHover = Color.Rgb(38, 172, 122),
          AccentPressed = Color.Rgb(20, 128, 88),
          Success = Color.Rgb(86, 222, 166),
          Warning = Color.Rgb(240, 188, 86),
          Focus = Color.Rgb(58, 214, 156),
          Link = Color.Rgb(58, 214, 156),
          Backdrop = Color.Rgb(6, 16, 12).WithAlpha(0.70),
          FontFamily = "",
          HeadingFontFamily = "",
          FontSize = 15.0,
          ControlRadius = 6.0,
          PanelRadius = 18.0,
        }
        let light = BuildFromSpec(lightSpec)
        let dark = BuildFromSpec(darkSpec)
        dark.HighContrast = WithHighContrast(dark)
        light.Dark = dark
        light.HighContrast = WithHighContrast(light)
        return light
      }
    }
  }
}
