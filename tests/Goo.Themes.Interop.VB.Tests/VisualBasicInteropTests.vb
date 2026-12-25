Imports Goo
Imports Goo.Themes
Imports Xunit

Public NotInheritable Class VisualBasicInteropTests
    <Fact>
    Public Sub PresetsAndModifiersWorkFromVisualBasic()
        Dim theme As Theme = Themes.[Default]
        Assert.NotNull(theme.Dark)
        Assert.Equal("Vend Sans", theme.FontFamily)

        Dim glass As Theme = Themes.WithGlass(Themes.Fluent)
        Assert.Equal(If(OperatingSystem.IsWindows(), WindowBackdrop.Mica, WindowBackdrop.Blurred), glass.Backdrop)

        Dim highContrast As Theme = Themes.WithHighContrast(Themes.Emerald)
        Assert.Equal(1.0, highContrast.GetMetric("high-contrast"))
        Assert.NotNull(highContrast.Dark)
    End Sub
End Class
