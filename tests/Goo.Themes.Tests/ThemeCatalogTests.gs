package Goo.Themes.Tests

import Goo
import Goo.Embedding
import Goo.Themes
import System
import System.Linq
import Xunit

internal sealed class TestEmbeddedHost : EmbeddedWindowHost {
    protected override func RequestFrame() { }
}

internal data struct ProbeResult(Root Theme?, Scoped Theme?) { }

internal sealed class ThemeProbeCell : Cell {
    private let onRoot Action[Theme?]
    private let onScoped Action[Theme?]
    private let scopedTheme Theme?

    internal init(onRoot Action[Theme?], onScoped Action[Theme?], scopedTheme Theme?) {
        this.onRoot = onRoot
        this.onScoped = onScoped
        this.scopedTheme = scopedTheme
    }

    protected override func Build() Blob {
        onRoot(Theme.Read())
        let child Blob = if let s = scopedTheme {
            Theme.Scope(
                s,
                () -> {
                    onScoped(Theme.Read())
                    return Text("Scoped")
                }
            )
        } else {
            Text("Root")
        }
        return Container{Gap: 0.0, child}
    }
}

/// Checks preset contracts, theme resolution and modifiers.
public open class ThemeCatalogTests {
    /// Verifies that each preset provides independent styles, fonts and tokens.
    @Fact
    public func AllPresetsExposeIndependentMutableThemesBundledFontsAndAlignedTokens() {
        let presets = []Func[Theme]{
            () -> Themes.Default,
            () -> Themes.Bone,
            () -> Themes.BoneGlass,
            () -> Themes.Ink,
            () -> Themes.InkGlass,
            () -> Themes.GitHubDark,
            () -> Themes.Fluent,
            () -> Themes.FluentMica,
            () -> Themes.FluentLight,
            () -> Themes.FluentDark,
            () -> Themes.Native,
            () -> Themes.Tactile,
            () -> Themes.Minimal,
            () -> Themes.EInk,
            () -> Themes.Aqua,
            () -> Themes.Aero,
        }
        let requiredColors = []string{
            "canvas",
            "panel",
            "raised",
            "overlay",
            "field",
            "sunken",
            "hover",
            "pressed",
            "active",
            "border",
            "input-border",
            "text",
            "muted-text",
            "disabled-text",
            "accent",
            "on-accent",
            "accent-hover",
            "accent-pressed",
            "focus",
            "link",
            "info",
            "info-fill",
            "success",
            "success-fill",
            "warning",
            "warning-fill",
            "danger",
            "danger-fill",
            "danger-quiet",
            "syntax-keyword",
            "syntax-string",
            "diff-added",
            "diff-removed",
        }
        let requiredMetrics = []string{
            "spacing",
            "control-height",
            "control-padding",
            "control-gap",
            "panel-padding",
            "control-radius",
            "panel-radius",
            "border-width",
            "focus-ring-width",
            "focus-ring-offset",
            "disabled-opacity",
            "font-size",
            "line-height",
            "caption-font-size",
            "label-font-size",
            "label-font-weight",
            "heading-font-size",
            "heading-font-weight",
            "spinner-period-ms",
        }
        let removedMetrics = []string{"controls", "selection", "row-inset"}
        let removedColors = []string{"series-0", "cb-0"}
        let requiredClasses = []string{
            "primary",
            "outline",
            "ghost",
            "subtle",
            "link",
            "danger",
            "card",
            "panel",
            "well",
            "overlay",
            "row",
            "selected",
            "muted",
            "code",
        }

        for factory in presets {
            let first = factory()
            let second = factory()
            Assert.NotSame(first, second)
            Assert.NotNull(first.BackgroundColor)
            Assert.NotNull(first.Color)
            Assert.NotNull(first.Button)
            Assert.NotNull(first.TextEntry)
            Assert.NotNull(first.TextEditor)
            Assert.NotNull(first.Portal)

            let fonts = first.Fonts
            Assert.NotNull(fonts)
            Assert.Equal(8, fonts!!.Count)
            Assert.Contains(fonts, f -> f.Family == "Vend Sans" && f.Weight == 400)
            Assert.Contains(fonts, f -> f.Family == "Vend Sans" && f.Weight == 600)
            Assert.Contains(fonts, f -> f.Family == "JetBrains Mono" && f.Weight == 400)

            for key in requiredColors {
                Assert.True(first.GetColor(key) != nil, "Missing color token: $key")
            }
            for key in requiredMetrics {
                Assert.True(first.GetMetric(key) != nil, "Missing metric token: $key")
            }
            for key in removedMetrics {
                Assert.True(first.GetMetric(key) == nil, "Removed 0.23 metric token still present: $key")
            }
            for key in removedColors {
                Assert.True(first.GetColor(key) == nil, "Removed 0.23 color token still present: $key")
            }
            for name in requiredClasses {
                Assert.True(first.Classes.ContainsKey(name), "Missing class style: $name")
            }
        }
    }

    /// Checks light and dark resolution and scoped overrides in an embedded window.
    @Fact
    public func AdaptiveThemesResolveLightAndDarkVariantsAndScopedOverridesOnEmbeddedHost() {
        let adaptive = []Func[Theme]{
            () -> Themes.Default,
            () -> Themes.Fluent,
            () -> Themes.FluentMica,
            () -> Themes.Native,
            () -> Themes.Tactile,
            () -> Themes.Minimal,
            () -> Themes.EInk,
            () -> Themes.Aqua,
            () -> Themes.Aero,
        }
        for factory in adaptive {
            let lightTheme = readResolvedTheme(factory(), ThemeMode.Light, nil).Root
            let darkTheme = readResolvedTheme(factory(), ThemeMode.Dark, nil).Root
            Assert.NotNull(lightTheme)
            Assert.NotNull(darkTheme)
            let light = Assert.NotNull(lightTheme!!.GetColor("canvas"))
            let dark = Assert.NotNull(darkTheme!!.GetColor("canvas"))
            Assert.True(
                relativeLuminance(light) > relativeLuminance(dark),
                "Light canvas must be brighter than dark canvas."
            )
        }

        let scopedResult = readResolvedTheme(Themes.Default, ThemeMode.Light, Themes.Fluent)
        Assert.NotNull(scopedResult.Root)
        Assert.NotNull(scopedResult.Scoped)
        Assert.Equal(Themes.Bone.GetColor("accent"), scopedResult.Root!!.GetColor("accent"))
        Assert.Equal(Themes.Fluent.GetColor("accent"), scopedResult.Scoped!!.GetColor("accent"))
    }

    /// Checks glass translucency, platform backdrops and theme variants.
    @Fact
    public func WithGlassConfiguresBackdropAndPreservesDarkAndHighContrastVariants() {
        let material = OperatingSystem.IsWindows() ? WindowBackdrop.Mica: WindowBackdrop.Blurred
        let glass = Themes.WithGlass(Themes.Default)
        Assert.Equal(material, glass.Backdrop)
        Assert.NotNull(glass.BackdropFallbackColor)
        Assert.Equal(uint8(255), glass.BackdropFallbackColor!!.A)
        Assert.True(glass.BackgroundColor!!.A < uint8(255))
        Assert.NotNull(glass.Dark)
        Assert.Equal(material, glass.Dark!!.Backdrop)
        Assert.Equal(material, Themes.FluentMica.Backdrop)
        Assert.NotNull(glass.HighContrast)
        Assert.Null(glass.GetMetric("row-inset"))

        let allPresets = []Func[Theme]{
            () -> Themes.Default,
            () -> Themes.Bone,
            () -> Themes.Ink,
            () -> Themes.GitHubDark,
            () -> Themes.Fluent,
            () -> Themes.FluentLight,
            () -> Themes.FluentDark,
            () -> Themes.Native,
            () -> Themes.Tactile,
            () -> Themes.Minimal,
            () -> Themes.EInk,
            () -> Themes.Aqua,
            () -> Themes.Aero,
        }
        for factory in allPresets {
            let source = factory()
            let themed = Themes.WithGlass(source)
            Assert.True(themed.BackgroundColor!!.A <= source.BackgroundColor!!.A, "Glass must not increase opacity.")
            Assert.True(themed.BackgroundColor!!.A < uint8(255), "WithGlass must keep background translucent.")
            if let dark = themed.Dark {
                Assert.True(
                    dark.BackgroundColor!!.A < uint8(255),
                    "WithGlass dark variant must keep background translucent."
                )
            }
        }
    }

    /// Verifies minimum contrast ratios and dark mode resolution.
    @Fact
    public func WithHighContrastBoostsLegibilityAndPreservesDarkVariant() {
        let hc = Themes.WithHighContrast(Themes.Default)
        Assert.Equal(1.0, hc.GetMetric("high-contrast"))
        Assert.True(hc.GetMetric("border-width") >= 2.0)
        let surface = Assert.NotNull(hc.GetColor("canvas"))
        let accent = Assert.NotNull(hc.GetColor("accent"))
        let onAccent = Assert.NotNull(hc.GetColor("on-accent"))
        let focus = Assert.NotNull(hc.GetColor("focus"))
        Assert.True(contrastRatio(accent, surface) >= 7.0, "High-contrast accent ratio must be >= 7:1")
        Assert.True(contrastRatio(onAccent, accent) >= 7.0, "High-contrast on-accent ratio must be >= 7:1")
        Assert.True(contrastRatio(focus, surface) >= 3.0, "High-contrast focus ratio must be >= 3:1")

        Assert.NotNull(hc.Dark)
        Assert.Equal(1.0, hc.Dark!!.GetMetric("high-contrast"))
        let darkResolved = readResolvedTheme(hc, ThemeMode.Dark, nil).Root
        Assert.NotNull(darkResolved)
        Assert.Equal(1.0, darkResolved!!.GetMetric("high-contrast"))
        Assert.NotEqual(hc.GetColor("canvas"), darkResolved!!.GetColor("canvas"))
    }

    /// Checks contrasting action labels in both color modes after removing glossy fills.
    @Fact
    public func GlossyThemesKeepHighContrastActionLabelsReadable() {
        for theme in[]Theme{Themes.Aqua, Themes.Aero} {
            let contrast = theme.HighContrast ?? throw InvalidOperationException()
            let dark = contrast.Dark ?? throw InvalidOperationException()
            for variant in[]Theme{contrast, dark} {
                let fill = Assert.NotNull(variant.GetColor("accent"))
                let label = Assert.NotNull(variant.GetColor("on-accent"))
                Assert.True(contrastRatio(fill, label) >= 7.0)
            }
        }
    }

    /// Requires both modifiers to reject a missing theme.
    @Fact
    public func ModifiersThrowOnNilTheme() {
        Assert.Throws[ArgumentNullException](
            () -> {
                let _ = Themes.WithGlass(default(Theme))
            }
        )
        Assert.Throws[ArgumentNullException](
            () -> {
                let _ = Themes.WithHighContrast(default(Theme))
            }
        )
    }

    shared {
        private func readResolvedTheme(theme Theme, mode ThemeMode, scopedTheme Theme?) ProbeResult {
            var observedRoot Theme? = nil
            var observedScoped Theme? = nil
            using let host = TestEmbeddedHost()
            host.Resize(640, 480, 640, 480)
            let window = Window{
                Size: LayoutSize(640.0, 480.0),
                Theme: theme,
                ThemeMode: mode,
                Root: ThemeProbeCell(
                    (r Theme?) -> {
                        observedRoot = r
                    },
                    (s Theme?) -> {
                        observedScoped = s
                    },
                    scopedTheme
                ),
            }
            window.Attach(host)
            host.RenderFrame(TimeSpan.FromSeconds(0.016))
            return ProbeResult(observedRoot, observedScoped)
        }

        private func linearChannel(byteVal uint8) float64 {
            let c = float64(byteVal) / 255.0
            return c <= 0.04045 ? c / 12.92: Math.Pow((c + 0.055) / 1.055, 2.4)
        }

        private func relativeLuminance(color Color) float64 ->
        0.2126 * linearChannel(color.R) + 0.7152 * linearChannel(color.G) + 0.0722 * linearChannel(color.B)

        private func contrastRatio(a Color, b Color) float64 {
            let l1 = relativeLuminance(a) + 0.05
            let l2 = relativeLuminance(b) + 0.05
            return Math.Max(l1, l2) / Math.Min(l1, l2)
        }
    }
}
