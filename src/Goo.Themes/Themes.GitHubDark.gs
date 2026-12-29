package Goo.Themes

import Goo

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    /// GitHub Dark palette with rounded controls and high-legibility accents.
    public prop GitHubDark Theme {
        get {
            let spec = InkSpec() with{
                Canvas = Color.Parse("#0d1117"),
                Panel = Color.Parse("#161b22"),
                Raised = Color.Parse("#21262d"),
                Overlay = Color.Parse("#1c2128"),
                Field = Color.Parse("#0d1117"),
                Hover = Color.Parse("#21262d"),
                Pressed = Color.Parse("#161b22"),
                Border = Color.Parse("#21262d"),
                InputBorder = Color.Parse("#89929b"),
                StrongBorder = Color.Parse("#89929b"),
                Text = Color.Parse("#ecf2f8"),
                MutedText = Color.Parse("#c6cdd5"),
                Placeholder = Color.Parse("#c6cdd5"),
                FaintText = Color.Parse("#89929b"),
                SubtleText = Color.Parse("#c6cdd5"),
                DisabledText = Color.Parse("#89929b"),
                Accent = Color.Parse("#77bdfb"),
                OnAccent = Color.Parse("#0d1117"),
                AccentHover = Color.Parse("#a2d2fb"),
                AccentPressed = Color.Parse("#77bdfb"),
                Info = Color.Parse("#cea5fb"),
                InfoFill = Color.Parse("#2c2c3c"),
                Success = Color.Parse("#7ce38b"),
                SuccessFill = Color.Parse("#223329"),
                Warning = Color.Parse("#faa356"),
                WarningFill = Color.Parse("#312b28"),
                Danger = Color.Parse("#fa7970"),
                DangerFill = Color.Parse("#fa7970"),
                DangerHover = Color.Parse("#fa7970"),
                DangerQuiet = Color.Parse("#312629"),
                Sunken = Color.Parse("#010409"),
                Active = Color.Parse("#1c334b"),
                Link = Color.Parse("#77bdfb"),
                Focus = Color.Parse("#77bdfb"),
            }
            let theme = BuildFromSpec(spec)
            theme.HighContrast = WithHighContrast(theme)
            return theme
        }
    }
}
