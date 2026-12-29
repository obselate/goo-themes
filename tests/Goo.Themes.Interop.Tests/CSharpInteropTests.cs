using Goo;
using Goo.Themes;
using Xunit;

namespace Goo.Themes.Interop.Tests;

public sealed class CSharpInteropTests
{
    [Fact]
    public void StaticPresetsAndModifiersWorkFromCSharp()
    {
        Theme theme = Themes.Default;
        Assert.NotNull(theme.Dark);
        Assert.NotNull(theme.Fonts);
        Assert.Equal("Vend Sans", theme.FontFamily);
        Assert.Equal(12.0, theme.GetMetric("caption-font-size"));
        Assert.Equal(18.0, theme.GetMetric("heading-font-size"));

        Theme glass = Themes.WithGlass(Themes.Fluent);
        Assert.Equal(OperatingSystem.IsWindows() ? WindowBackdrop.Mica : WindowBackdrop.Blurred, glass.Backdrop);
        Assert.NotNull(glass.Dark);

        Theme highContrast = Themes.WithHighContrast(Themes.Ink);
        Assert.Equal(1.0, highContrast.GetMetric("high-contrast"));

        Blob scoped = Theme.Scope(Themes.GitHubDark, () => new Text("Scoped"));
        Assert.NotNull(scoped);
    }
}
