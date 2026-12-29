package Goo.Themes.Showcase.Models

import Goo
import Goo.Themes
import System

internal enum ThemeGroup {
    Adaptive,
    Light,
    Dark,
}

internal sealed class ThemeEntry {
    public let Name string
    public let Group ThemeGroup
    public let Factory Func[Theme]

    internal init(name string, group ThemeGroup, factory Func[Theme]) {
        Name = name
        Group = group
        Factory = factory
    }
}

internal shared class ThemeCatalog {
    public let Entries[]ThemeEntry = []ThemeEntry{
        ThemeEntry("Default", ThemeGroup.Adaptive, () -> Themes.Default),
        ThemeEntry("Fluent", ThemeGroup.Adaptive, () -> Themes.Fluent),
        ThemeEntry("FluentMica", ThemeGroup.Adaptive, () -> Themes.FluentMica),
        ThemeEntry("Native", ThemeGroup.Adaptive, () -> Themes.Native),
        ThemeEntry("Tactile", ThemeGroup.Adaptive, () -> Themes.Tactile),
        ThemeEntry("Minimal", ThemeGroup.Adaptive, () -> Themes.Minimal),
        ThemeEntry("EInk", ThemeGroup.Adaptive, () -> Themes.EInk),
        ThemeEntry("Aqua", ThemeGroup.Adaptive, () -> Themes.Aqua),
        ThemeEntry("Aero", ThemeGroup.Adaptive, () -> Themes.Aero),
        ThemeEntry("Bone", ThemeGroup.Light, () -> Themes.Bone),
        ThemeEntry("BoneGlass", ThemeGroup.Light, () -> Themes.BoneGlass),
        ThemeEntry("FluentLight", ThemeGroup.Light, () -> Themes.FluentLight),
        ThemeEntry("Ink", ThemeGroup.Dark, () -> Themes.Ink),
        ThemeEntry("InkGlass", ThemeGroup.Dark, () -> Themes.InkGlass),
        ThemeEntry("GitHubDark", ThemeGroup.Dark, () -> Themes.GitHubDark),
        ThemeEntry("FluentDark", ThemeGroup.Dark, () -> Themes.FluentDark),
    }

    public func Resolve(entry ThemeEntry, glass bool, highContrast bool) Theme {
        var theme = entry.Factory()
        if glass {
            theme = Themes.WithGlass(theme)
        }
        if highContrast {
            theme = Themes.WithHighContrast(theme)
        }
        return theme
    }

    public func PreferredMode(entry ThemeEntry, preferDark bool) ThemeMode -> switch entry.Group {
        case ThemeGroup.Light: ThemeMode.Light
        case ThemeGroup.Dark: ThemeMode.Dark
        default: preferDark ? ThemeMode.Dark: ThemeMode.Light
    }

    public func FindIndex(name string) int32 {
        for i in 0 ... Entries.Length {
            if Entries[i].Name == name {
                return i
            }
        }
        return 0
    }
}
