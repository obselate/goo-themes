namespace Goo.Themes.Interop.FSharp.Tests

open Goo
open Goo.Themes
open Xunit

module FSharpInteropTests =
    [<Fact>]
    let ``Presets and modifiers compose cleanly from F#`` () =
        let theme = Themes.Default
        Assert.NotNull(theme.Dark)
        Assert.Equal("Vend Sans", theme.FontFamily)

        let glass = Themes.WithGlass(Themes.Paper)
        let material = if System.OperatingSystem.IsWindows() then WindowBackdrop.Mica else WindowBackdrop.Blurred
        Assert.Equal(System.Nullable material, glass.Backdrop)

        let hc = Themes.WithHighContrast(Themes.Cyber)
        Assert.Equal(1.0, hc.GetMetric("high-contrast").Value)
        Assert.NotNull(hc.Dark)
