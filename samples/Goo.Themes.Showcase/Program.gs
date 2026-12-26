package Goo.Themes.Showcase

import Goo
import Goo.Themes
import Goo.Themes.Showcase.Models
import Goo.Themes.Showcase.Views
import System
import System.Collections.Generic

func Main() {
  let scenes = Dictionary[string, Func[Cell]]()
  scenes["all-light"] = () -> ShowcaseApp(0, 0, false)
  scenes["all-dark"] = () -> ShowcaseApp(0, 0, true)
  scenes["inspect-default"] = () -> ShowcaseApp(ThemeCatalog.FindIndex("Default"), 1, false)
  scenes["inspect-ink"] = () -> ShowcaseApp(ThemeCatalog.FindIndex("Ink"), 1, true)
  scenes["inspect-cyber"] = () -> ShowcaseApp(ThemeCatalog.FindIndex("Cyber"), 1, true)
  scenes["inspect-fluent"] = () -> ShowcaseApp(ThemeCatalog.FindIndex("Fluent"), 1, false)

  let window = Window{
    Title: "Goo Themes",
    Size: LayoutSize(1360.0, 860.0),
    MinSize: LayoutSize(820.0, 560.0),
    Theme: Themes.Default,
    Backdrop: WindowBackdrop.Transparent,
    ThemeTransition: Motion.Tween(TimeSpan.FromMilliseconds(180.0), Easing.EaseOut),
    Scenes: scenes,
    Root: ShowcaseApp(),
  }
  Application.Run(window)
}
