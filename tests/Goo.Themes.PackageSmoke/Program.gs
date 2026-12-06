package Goo.Themes.PackageSmoke

import Goo
import Goo.Themes
import System

internal sealed class SmokeHost : EmbeddedWindowHost {
  protected override func RequestFrame() { }
  protected override func LoadVulkanLibrary() bool -> throw NotSupportedException()
  protected override func GetVulkanGetInstanceProcAddr() nint -> throw NotSupportedException()
  protected override func UnloadVulkanLibrary() -> throw NotSupportedException()
  protected override func GetVulkanInstanceExtensions() []string -> throw NotSupportedException()
  protected override func CreateVulkanSurface(instance nint, out surface uint64) bool -> throw NotSupportedException()
  protected override func DestroyVulkanSurface(instance nint, surface uint64) -> throw NotSupportedException()
}

internal sealed class ProbeCell : Cell {
  internal var LastRead Theme?
  internal var ScopedRead Theme?
  internal var BlankRead Theme?

  public override func Build() Blob {
    LastRead = Theme.Read()
    return Column{
      Children: []Blob{
        Button{ Children: []Blob{ Text("default") } },
        Button{ Class: "primary", Children: []Blob{ Text("primary") } },
        Container{ Class: "card", Children: []Blob{ Text("card") } },
        Theme.Scope(Themes.Emerald, () -> {
          ScopedRead = Theme.Read()
          return Button{ Class: "primary", Children: []Blob{ Text("emerald") } }
        }),
        Theme.Scope(nil, () -> {
          BlankRead = Theme.Read()
          return Button{ Children: []Blob{ Text("blank") } }
        }),
      },
    }
  }
}

func Require(condition bool, message string) {
  if !condition { throw InvalidOperationException(message) }
}

func VerifyTokens(name string, theme Theme) {
  Require(theme.TryGetBackgroundColor(out var bg) && bg != Color{}, name + " missing BackgroundColor")
  Require(theme.TryGetTextColor(out var fg) && fg != Color{}, name + " missing TextColor")
  Require(theme.Button != nil, name + " missing Button slot")
  Require(theme.TextEntry != nil, name + " missing TextEntry slot")
  Require(theme.TextEditor != nil, name + " missing TextEditor slot")
  Require(theme.Portal != nil, name + " missing Portal slot")
  Require(theme.Classes.ContainsKey("primary"), name + " missing primary class")
  Require(theme.Classes.ContainsKey("card"), name + " missing card class")
  Require(theme.TryGetColor("accent", out var acc) && acc != Color{}, name + " missing accent color token")
  Require(theme.TryGetColor("panel", out var pnl) && pnl != Color{}, name + " missing panel color token")
  Require(theme.TryGetMetric("spacing", out var sp) && sp > 0.0, name + " missing spacing metric")
  Require(theme.TryGetMetric("control-height", out var ch) && ch > 0.0, name + " missing control-height metric")
}

func Main() {
  let named = []ValueTuple[string, Theme]{
    ("Default", Themes.Default),
    ("Bone", Themes.Bone),
    ("BoneGlass", Themes.BoneGlass),
    ("Ink", Themes.Ink),
    ("InkGlass", Themes.InkGlass),
    ("GitHubDark", Themes.GitHubDark),
    ("Fluent", Themes.Fluent),
    ("FluentMica", Themes.FluentMica),
    ("FluentLight", Themes.FluentLight),
    ("FluentDark", Themes.FluentDark),
    ("Native", Themes.Native),
    ("Paper", Themes.Paper),
    ("Nordic", Themes.Nordic),
    ("Cyber", Themes.Cyber),
    ("Emerald", Themes.Emerald),
  }
  for entry in named {
    VerifyTokens(entry.Item1, entry.Item2)
    if let dark = entry.Item2.Dark {
      VerifyTokens(entry.Item1 + ".Dark", dark)
    }
    if let hc = entry.Item2.HighContrast {
      VerifyTokens(entry.Item1 + ".HighContrast", hc)
    }
  }

  Require(Themes.Default.Dark != nil, "Default theme must provide a Dark variant")
  Require(Themes.Fluent.Dark != nil, "Fluent theme must provide a Dark variant")
  Require(Themes.FluentLight.Dark == nil, "FluentLight must stay fixed without a Dark variant")
  Require(Themes.FluentDark.Dark == nil, "FluentDark must stay fixed without a Dark variant")
  Require(Themes.BoneGlass.Backdrop == WindowBackdrop.Blur, "BoneGlass must request backdrop blur")
  Require(Themes.InkGlass.Backdrop == WindowBackdrop.Blur, "InkGlass must request backdrop blur")
  Require(Themes.FluentMica.Backdrop == WindowBackdrop.Blur, "FluentMica must request backdrop blur")

  using let host = SmokeHost()
  let cell = ProbeCell()
  let theme = Themes.Default
  let window = Window{ Root: cell, Theme: theme }
  try {
    host.Resize(400, 300, 400, 300)
    window.Attach(host)
    host.RenderFrame(0.0)

    Require(Object.ReferenceEquals(Theme.Read(window), theme), "Initial window theme should resolve to light variant")
    Require(Object.ReferenceEquals(cell.LastRead, theme), "Theme.Read inside Cell should match light variant")
    Require(cell.ScopedRead != nil, "Theme.Scope(Emerald) should expose scoped theme to Theme.Read")
    Require(cell.BlankRead == nil, "Theme.Scope(nil) should clear theme to nil")

    window.ThemeMode = ThemeMode.Dark
    host.RenderFrame(0.0)
    Require(Object.ReferenceEquals(Theme.Read(window), theme.Dark), "Dark mode should resolve Default.Dark")
    Require(Object.ReferenceEquals(cell.LastRead, theme.Dark), "Cell should rebuild with Dark variant")

    host.UpdatePreferences(PlatformPreferences{ Theme: SystemTheme.Dark, HighContrast: true })
    host.RenderFrame(0.0)
    Require(Object.ReferenceEquals(Theme.Read(window), theme.Dark!!.HighContrast), "HighContrast preference should resolve Dark.HighContrast")
  } finally {
    window.RequestClose()
  }

  Console.WriteLine("Goo.Themes package smoke passed for " + named.Length.ToString() + " themes.")
}
