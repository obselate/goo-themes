package Goo.Themes

import Goo
import System

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    private func buildNativeVariant(dark bool) Theme {
        if OperatingSystem.IsWindows() {
            let spec = (dark ? FluentDarkSpec(): FluentLightSpec()) with{
                FontFamily = "Segoe UI, Vend Sans",
                MonoFontFamily = "Cascadia Mono, JetBrains Mono",
            }
            let baseTheme = BuildFromSpec(spec)
            let theme = Theme{
                BasedOn: baseTheme,
                BackgroundColor: Color.Transparent,
                Backdrop: WindowBackdrop.Mica,
                BackdropFallbackColor: spec.Canvas.WithOpacity(1.0),
            }
            theme.SetColor("glass", Color.Transparent)
            theme.HighContrast = WithHighContrast(baseTheme)
            return theme
        }
        if OperatingSystem.IsMacOS() {
            let spec = if dark {
                InkSpec() with{
                    Canvas = Color.Parse("#323232"),
                    Panel = Color.Parse("#1e1e1e"),
                    Raised = Color.Parse("#3a3a3a"),
                    Field = Color.Parse("#1e1e1e"),
                    Hover = Color.Parse("#353535"),
                    Pressed = Color.Parse("#404040"),
                    Border = Color.Parse("#353535"),
                    InputBorder = Color.Parse("#98989d"),
                    StrongBorder = Color.Parse("#98989d"),
                    Text = Color.Parse("#dddddd"),
                    MutedText = Color.Parse("#9a9a9a"),
                    Placeholder = Color.Parse("#9a9a9a"),
                    FaintText = Color.Parse("#9a9a9a"),
                    SubtleText = Color.Parse("#9a9a9a"),
                    DisabledText = Color.Parse("#565656"),
                    Accent = Color.Parse("#0a84ff"),
                    AccentHover = Color.Parse("#0a84ff"),
                    AccentPressed = Color.Parse("#0a84ff"),
                    Sunken = Color.Parse("#1e1e1e"),
                    Active = Color.Parse("#464646"),
                    Focus = Color.Parse("#0a84ff"),
                    FontFamily = "system-ui, Vend Sans",
                    MonoFontFamily = "SF Mono, JetBrains Mono",
                    FontSize = 13.0,
                    LabelFontSize = 13.0,
                    LineHeight = 16.0 / 13.0,
                    ControlHeight = 28.0,
                    AccentSelectedClass = true,
                }
            } else {
                BoneSpec() with{
                    Canvas = Color.Parse("#ececec"),
                    Panel = Color.Parse("#ffffff"),
                    Raised = Color.Parse("#ffffff"),
                    Hover = Color.Parse("#e5e5e5"),
                    Pressed = Color.Parse("#d9d9d9"),
                    Border = Color.Parse("#e5e5e5"),
                    InputBorder = Color.Parse("#8e8e93"),
                    StrongBorder = Color.Parse("#8e8e93"),
                    Text = Color.Parse("#262626"),
                    MutedText = Color.Parse("#666666"),
                    Placeholder = Color.Parse("#666666"),
                    FaintText = Color.Parse("#666666"),
                    SubtleText = Color.Parse("#666666"),
                    DisabledText = Color.Parse("#bfbfbf"),
                    Accent = Color.Parse("#007aff"),
                    AccentHover = Color.Parse("#007aff"),
                    AccentPressed = Color.Parse("#007aff"),
                    Sunken = Color.Parse("#ececec"),
                    Active = Color.Parse("#ffffff"),
                    Focus = Color.Parse("#007aff"),
                    FontFamily = "system-ui, Vend Sans",
                    MonoFontFamily = "SF Mono, JetBrains Mono",
                    FontSize = 13.0,
                    LabelFontSize = 13.0,
                    LineHeight = 16.0 / 13.0,
                    ControlHeight = 28.0,
                    AccentSelectedClass = true,
                }
            }
            let baseTheme = BuildFromSpec(spec)
            let theme = Theme{
                BasedOn: baseTheme,
                BackgroundColor: Color.Transparent,
                Backdrop: WindowBackdrop.Blurred,
                BackdropFallbackColor: spec.Canvas.WithOpacity(1.0),
            }
            theme.SetColor("glass", Color.Transparent)
            theme.HighContrast = WithHighContrast(baseTheme)
            return theme
        }
        return dark ? Ink: Bone
    }

    /// Adaptive platform-native theme using Fluent Mica on Windows, vibrancy on macOS, and Bone/Ink on Linux.
    public prop Native Theme {
        get {
            let light = buildNativeVariant(false)
            light.Dark = buildNativeVariant(true)
            return light
        }
    }
}
