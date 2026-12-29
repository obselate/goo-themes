package Goo.Themes.Showcase.Views

import Goo
import Goo.Themes
import Goo.Themes.Showcase.Models
import System

internal sealed class ShowcaseApp : Cell {
    private let selectedIndex State[int32]
    private let viewMode State[int32]
    private let darkMode State[bool]
    private let glassEnabled State[bool]
    private let highContrastEnabled State[bool]
    private let modalOpen State[bool]
    private let sampleInput State[string]
    private let editorController TextEditorController

    internal init(initialIndex int32 = 0, initialViewMode int32 = 0, initialDark bool = false) {
        selectedIndex = State[int32](initialIndex)
        viewMode = State[int32](initialViewMode)
        darkMode = State[bool](initialDark)
        glassEnabled = State[bool](false)
        highContrastEnabled = State[bool](false)
        modalOpen = State[bool](false)
        sampleInput = State[string]("Goo.Themes")
        editorController = TextEditorController(
            "let window = Window{\n  Title: \"Studio\",\n  Theme: Themes.Default,\n  Root: App(),\n}"
        )
    }

    protected override func Mounted() {
        applyWindowTheme(selectedIndex.Value, darkMode.Value, glassEnabled.Value, highContrastEnabled.Value)
    }

    protected override func Unmounting() {
        editorController.Dispose()
    }

    private func applyWindowTheme(index int32, dark bool, glass bool, hc bool) {
        let entry = ThemeCatalog.Entries[index]
        let window = this.Host
        window.ThemeMode = ThemeCatalog.PreferredMode(entry, dark)
        window.Theme = ThemeCatalog.Resolve(entry, glass, hc)
    }

    private func selectTheme(index int32, openInspect bool) {
        let entry = ThemeCatalog.Entries[index]
        let nextDark = switch entry.Group {
            case ThemeGroup.Light: false
            case ThemeGroup.Dark: true
            default: darkMode.Value
        }
        selectedIndex.Value = index
        darkMode.Value = nextDark
        if openInspect {
            viewMode.Value = 1
        }
        applyWindowTheme(index, nextDark, glassEnabled.Value, highContrastEnabled.Value)
    }

    private func toggleDark() {
        let next = !darkMode.Value
        darkMode.Value = next
        applyWindowTheme(selectedIndex.Value, next, glassEnabled.Value, highContrastEnabled.Value)
    }

    private func toggleGlass() {
        let next = !glassEnabled.Value
        glassEnabled.Value = next
        applyWindowTheme(selectedIndex.Value, darkMode.Value, next, highContrastEnabled.Value)
    }

    private func toggleHighContrast() {
        let next = !highContrastEnabled.Value
        highContrastEnabled.Value = next
        applyWindowTheme(selectedIndex.Value, darkMode.Value, glassEnabled.Value, next)
    }

    protected override func Build() Blob {
        let activeIndex = selectedIndex.Value
        let mode = viewMode.Value
        let dark = darkMode.Value
        let glass = glassEnabled.Value
        let hc = highContrastEnabled.Value
        let theme = Theme.Read() ?? Themes.Default

        let root = Row{Width: Length.Percent(100.0), Height: Length.Percent(100.0), MinWidth: 0.0, MinHeight: 0.0,}
        root.Add(buildSidebar(theme, activeIndex, mode, dark, glass, hc))
        root.Add(buildMainPane(theme, activeIndex, mode, glass, hc))
        if modalOpen.Value {
            root.Add(buildModal(theme, ThemeCatalog.Entries[activeIndex]))
        }
        return root
    }

    private func buildSidebar(theme Theme, activeIndex int32, mode int32, dark bool, glass bool, hc bool) Blob {
        let radiusSm = theme.GetMetric("radius-sm", 4.0)
        let borderWidth = theme.GetMetric("border-width", 1.0)
        let isGlass = theme.Backdrop == WindowBackdrop.Blurred || theme.Backdrop == WindowBackdrop.Mica
        let sidebar = Column{
            Width: 236.0,
            Height: Length.Percent(100.0),
            FlexShrink: 0.0,
            Class: "panel",
            BorderWidth: Edges{Right: borderWidth},
            Padding: 14.0,
            Gap: 12.0,
        }
        if isGlass {
            sidebar.BackgroundColor = Color.Transparent
        }

        let modeRow = Row{Gap: 6.0, Width: Length.Percent(100.0)}
        modeRow.Add(
            Button{
                Class: mode == 0 ? "primary": "subtle",
                FlexGrow: 1.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                OnClick: () -> {
                    viewMode.Value = 0
                },
                Text("All Themes"),
            }
        )
        modeRow.Add(
            Button{
                Class: mode == 1 ? "primary": "subtle",
                FlexGrow: 1.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                OnClick: () -> {
                    viewMode.Value = 1
                },
                Text("Inspect"),
            }
        )
        sidebar.Add(modeRow)

        let toggleRow = Row{Gap: 6.0, Width: Length.Percent(100.0)}
        toggleRow.Add(
            Button{
                Class: dark ? "primary": "outline",
                FlexGrow: 1.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                OnClick: () -> toggleDark(),
                Text(dark ? "Dark": "Light"),
            }
        )
        toggleRow.Add(
            Button{
                Class: glass ? "primary": "outline",
                FlexGrow: 1.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                OnClick: () -> toggleGlass(),
                Text("Glass"),
            }
        )
        sidebar.Add(toggleRow)

        sidebar.Add(
            Button{
                Class: hc ? "primary": "outline",
                Width: Length.Percent(100.0),
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                OnClick: () -> toggleHighContrast(),
                Text("High Contrast"),
            }
        )

        let list = Column{
            FlexGrow: 1.0,
            MinHeight: 0.0,
            Width: Length.Percent(100.0),
            OverflowY: Overflow.Scroll,
            Gap: 2.0,
        }
        addGroupItems(list, "Adaptive", ThemeGroup.Adaptive, activeIndex, dark, radiusSm)
        addGroupItems(list, "Light", ThemeGroup.Light, activeIndex, dark, radiusSm)
        addGroupItems(list, "Dark", ThemeGroup.Dark, activeIndex, dark, radiusSm)
        sidebar.Add(list)
        return sidebar
    }

    private func addGroupItems(
        list Column,
        title string,
        group ThemeGroup,
        activeIndex int32,
        dark bool,
        radiusSm float64
    ) {
        list.Add(
            Text{
                Class: "muted",
                Content: title,
                FontSize: 11.0,
                FontWeight: 600,
                Padding: Edges{Top: 8.0, Bottom: 4.0, Left: 8.0, Right: 8.0},
            }
        )
        for i in 0 ... ThemeCatalog.Entries.Length {
            let entry = ThemeCatalog.Entries[i]
            if entry.Group != group {
                continue
            }
            let idx = i
            let isSelected = idx == activeIndex
            let sample = entry.Factory()
            let preview = dark ? (sample.Dark ?? sample): sample
            let swatchColor = preview.GetColor("accent", Color.Transparent)
            let borderColor = preview.GetColor("border", Color.Transparent)
            let rowBtn = Button{
                Class: isSelected ? "selected": "row",
                Width: Length.Percent(100.0),
                Height: 32.0,
                MinWidth: 0.0,
                BorderWidth: 0.0,
                BorderRadius: radiusSm,
                BoxShadows: []BoxShadow{},
                FlexDirection: FlexDirection.Row,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 10.0, Right: 10.0},
                JustifyContent: JustifyContent.Start,
                AlignItems: AlignItems.Center,
                Gap: 8.0,
                OnClick: () -> selectTheme(idx, false),
            }
            rowBtn.Add(
                Container{
                    Width: 10.0,
                    Height: 10.0,
                    FlexShrink: 0.0,
                    BackgroundColor: swatchColor,
                    BorderWidth: 1.0,
                    BorderColor: borderColor,
                    BorderRadius: 5.0,
                }
            )
            rowBtn.Add(Text{Content: entry.Name, FontWeight: isSelected ? 600: 400})
            list.Add(rowBtn)
        }
    }

    private func buildMainPane(theme Theme, activeIndex int32, mode int32, glass bool, hc bool) Blob {
        let main = Column{
            FlexGrow: 1.0,
            FlexShrink: 1.0,
            MinWidth: 0.0,
            MinHeight: 0.0,
            Height: Length.Percent(100.0),
            OverflowY: Overflow.Scroll,
            Padding: 20.0,
            Gap: 16.0,
        }
        if mode == 0 {
            main.Add(buildAllThemesGrid(activeIndex, glass, hc))
        } else {
            buildInspectContent(main, theme, ThemeCatalog.Entries[activeIndex])
        }
        return main
    }

    private func buildAllThemesGrid(activeIndex int32, glass bool, hc bool) Blob {
        let grid = Row{
            Width: Length.Percent(100.0),
            FlexWrap: FlexWrap.Wrap,
            Gap: 16.0,
            AlignItems: AlignItems.Stretch,
        }
        for i in 0 ... ThemeCatalog.Entries.Length {
            let idx = i
            let entry = ThemeCatalog.Entries[idx]
            let isSelected = idx == activeIndex
            let scoped = ThemeCatalog.Resolve(entry, glass, hc)
            grid.Add(Theme.Scope(scoped, () -> buildThemeCard(entry, idx, isSelected, scoped)))
        }
        return grid
    }

    private func buildThemeCard(entry ThemeEntry, index int32, isSelected bool, fallback Theme) Blob {
        let t = Theme.Read() ?? fallback
        let shellBg = t.BackgroundColor ?? t.GetColor("canvas", Color.Transparent)
        let border = t.GetColor("border", Color.Transparent)
        let accent = t.GetColor("accent", Color.Transparent)
        let panelRadius = t.GetMetric("panel-radius", 10.0)
        let borderWidth = t.GetMetric("border-width", 1.0)
        let inset = 10.0
        let outerRadius = panelRadius + inset

        let shell = Column{
            FlexBasis: 310.0,
            MinWidth: 268.0,
            FlexGrow: 1.0,
            FlexShrink: 1.0,
            BackgroundColor: shellBg,
            BorderWidth: isSelected ? 2.0: borderWidth,
            BorderColor: isSelected ? accent: border,
            BorderRadius: outerRadius,
            Padding: inset,
            Gap: 10.0,
        }

        let card = Column{
            Class: "card",
            Width: Length.Percent(100.0),
            BorderRadius: panelRadius,
            Padding: 12.0,
            Gap: 10.0,
        }

        let header = Row{
            Width: Length.Percent(100.0),
            JustifyContent: JustifyContent.SpaceBetween,
            AlignItems: AlignItems.Center,
            Gap: 8.0,
        }
        header.Add(Text{Content: entry.Name, FontSize: 15.0, FontWeight: 600})
        header.Add(
            Button{
                Class: "ghost",
                Height: 26.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 4.0, Bottom: 4.0, Left: 8.0, Right: 8.0},
                OnClick: () -> selectTheme(index, true),
                Text("Inspect"),
            }
        )
        card.Add(header)

        card.Add(Text{Class: "muted", Content: "Cascading typography and surface contrast."})
        card.Add(Text{Class: "code", FontSize: 12.0, Content: "Themes.${entry.Name}"})

        let actions = Row{Gap: 6.0, FlexWrap: FlexWrap.Wrap}
        actions.Add(
            Button{
                Class: "primary",
                Height: 28.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 4.0, Bottom: 4.0, Left: 10.0, Right: 10.0},
                OnClick: () -> selectTheme(index, false),
                Text("Apply"),
            }
        )
        actions.Add(
            Button{
                Height: 28.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 4.0, Bottom: 4.0, Left: 10.0, Right: 10.0},
                OnClick: () -> selectTheme(index, false),
                Text("Default"),
            }
        )
        actions.Add(
            Button{
                Class: "danger",
                Height: 28.0,
                MinWidth: 0.0,
                Padding: Edges{Top: 4.0, Bottom: 4.0, Left: 10.0, Right: 10.0},
                OnClick: () -> selectTheme(index, false),
                Text("Delete"),
            }
        )
        card.Add(actions)

        card.Add(
            TextEntry{
                Value: sampleInput.Value,
                Placeholder: "Type here...",
                Width: Length.Percent(100.0),
                Height: 28.0,
                OnChange: v -> {
                    sampleInput.Value = v
                },
            }
        )

        let swatchKeys = []string{"canvas", "panel", "raised", "accent", "success", "danger"}
        let swatches = Row{Width: Length.Percent(100.0), Gap: 4.0}
        for key in swatchKeys {
            swatches.Add(
                Container{
                    FlexGrow: 1.0,
                    Height: 12.0,
                    BackgroundColor: t.GetColor(key, Color.Transparent),
                    BorderWidth: 1.0,
                    BorderColor: border,
                    BorderRadius: 3.0,
                }
            )
        }
        card.Add(swatches)
        shell.Add(card)
        return shell
    }

    private func buildInspectContent(main Column, theme Theme, entry ThemeEntry) {
        let controlRadius = theme.GetMetric("control-radius", 6.0)
        let borderWidth = theme.GetMetric("border-width", 1.0)
        let border = theme.GetColor("border", Color.Transparent)

        let header = Row{
            Width: Length.Percent(100.0),
            JustifyContent: JustifyContent.SpaceBetween,
            AlignItems: AlignItems.Center,
            FlexWrap: FlexWrap.Wrap,
            Gap: 12.0,
        }
        header.Add(Text{Content: entry.Name, FontSize: 22.0, FontWeight: 600})
        let headerActions = Row{Gap: 8.0}
        headerActions.Add(
            Button{
                Class: "outline",
                OnClick: () -> {
                    viewMode.Value = 0
                },
                Text("All Themes"),
            }
        )
        headerActions.Add(
            Button{
                Class: "primary",
                OnClick: () -> {
                    modalOpen.Value = true
                },
                Text("Open Modal"),
            }
        )
        header.Add(headerActions)
        main.Add(header)
        if theme.Classes.ContainsKey("preview") {
            main.Add(Cell.Mount[CanvasPreview]())
        }

        let buttonsCard = Column{Class: "card", Width: Length.Percent(100.0), Gap: 12.0}
        buttonsCard.Add(Text{Content: "Buttons", FontSize: 15.0, FontWeight: 600})
        let btnRow = Row{Gap: 8.0, FlexWrap: FlexWrap.Wrap, AlignItems: AlignItems.Center}
        btnRow.Add(Button{Class: "primary", Text("Primary")})
        btnRow.Add(Button(Text("Default")))
        btnRow.Add(Button{Class: "outline", Text("Outline")})
        btnRow.Add(Button{Class: "ghost", Text("Ghost")})
        btnRow.Add(Button{Class: "subtle", Text("Subtle")})
        btnRow.Add(Button{Class: "link", Text("Link")})
        btnRow.Add(Button{Class: "danger", Text("Danger")})
        btnRow.Add(Button{Disabled: true, Text("Disabled")})
        buttonsCard.Add(btnRow)
        main.Add(buttonsCard)

        let inputsCard = Column{Class: "card", Width: Length.Percent(100.0), Gap: 12.0}
        inputsCard.Add(Text{Content: "Inputs", FontSize: 15.0, FontWeight: 600})
        let entryRow = Row{Width: Length.Percent(100.0), Gap: 10.0, FlexWrap: FlexWrap.Wrap}
        entryRow.Add(
            TextEntry{
                Value: sampleInput.Value,
                Placeholder: "Editable input",
                FlexGrow: 1.0,
                MinWidth: 200.0,
                OnChange: v -> {
                    sampleInput.Value = v
                },
            }
        )
        entryRow.Add(TextEntry{Value: "", Placeholder: "Placeholder text", FlexGrow: 1.0, MinWidth: 200.0,})
        entryRow.Add(TextEntry{Value: "Read-only", Disabled: true, FlexGrow: 1.0, MinWidth: 160.0,})
        inputsCard.Add(entryRow)
        inputsCard.Add(
            TextEditor{Controller: editorController, Width: Length.Percent(100.0), Height: 120.0, Padding: 10.0,}
        )
        main.Add(inputsCard)

        let surfacesCard = Column{Class: "card", Width: Length.Percent(100.0), Gap: 12.0}
        surfacesCard.Add(Text{Content: "Surfaces & Status", FontSize: 15.0, FontWeight: 600})
        let surfaceRow = Row{Width: Length.Percent(100.0), Gap: 10.0, FlexWrap: FlexWrap.Wrap}
        surfaceRow.Add(
            Column{
                Class: "well",
                FlexGrow: 1.0,
                MinWidth: 160.0,
                Padding: 12.0,
                Gap: 4.0,
                Text{Content: "Well", FontWeight: 600},
                Text{Class: "muted", Content: "Recessed container"},
            }
        )
        surfaceRow.Add(
            Column{
                Class: "panel",
                FlexGrow: 1.0,
                MinWidth: 160.0,
                Padding: 12.0,
                Gap: 4.0,
                Text{Content: "Panel", FontWeight: 600},
                Text{Class: "muted", Content: "Flat structural surface"},
            }
        )
        surfaceRow.Add(
            Column{
                Class: "selected",
                FlexGrow: 1.0,
                MinWidth: 160.0,
                BorderRadius: controlRadius,
                Padding: 12.0,
                Gap: 4.0,
                Text{Content: "Selected", FontWeight: 600},
                Text{Content: "Active list item"},
            }
        )
        surfacesCard.Add(surfaceRow)

        let statusRow = Row{Width: Length.Percent(100.0), Gap: 8.0, FlexWrap: FlexWrap.Wrap}
        let statusClasses = []string{"info", "success", "warning", "danger"}
        let statusLabels = []string{"Info", "Success", "Warning", "Danger"}
        for i in 0 ... statusClasses.Length {
            statusRow.Add(
                Container{
                    Class: statusClasses[i],
                    FlexGrow: 1.0,
                    MinWidth: 110.0,
                    BorderWidth: borderWidth,
                    BorderRadius: controlRadius,
                    Padding: Edges{Top: 8.0, Bottom: 8.0, Left: 12.0, Right: 12.0},
                    Text{Content: statusLabels[i], FontWeight: 600},
                }
            )
        }
        surfacesCard.Add(statusRow)
        main.Add(surfacesCard)

        let tokensCard = Column{Class: "card", Width: Length.Percent(100.0), Gap: 12.0}
        tokensCard.Add(Text{Content: "Tokens", FontSize: 15.0, FontWeight: 600})
        let tokenKeys = []string{
            "canvas",
            "panel",
            "raised",
            "overlay",
            "field",
            "sunken",
            "hover",
            "border",
            "text",
            "muted-text",
            "accent",
            "info",
            "success",
            "warning",
            "danger",
            "syntax-keyword",
            "syntax-string",
            "syntax-number",
            "syntax-function",
            "syntax-type",
            "diff-added",
            "diff-removed",
            "diff-changed",
        }
        let tokenGrid = Row{Width: Length.Percent(100.0), Gap: 8.0, FlexWrap: FlexWrap.Wrap}
        for key in tokenKeys {
            let c = theme.GetColor(key, Color.Transparent)
            let tile = Row{
                Width: 156.0,
                AlignItems: AlignItems.Center,
                Gap: 8.0,
                Padding: Edges{Top: 6.0, Bottom: 6.0, Left: 8.0, Right: 8.0},
                BorderWidth: borderWidth,
                BorderColor: border,
                BorderRadius: controlRadius,
            }
            tile.Add(
                Container{
                    Width: 16.0,
                    Height: 16.0,
                    FlexShrink: 0.0,
                    BackgroundColor: c,
                    BorderWidth: 1.0,
                    BorderColor: border,
                    BorderRadius: 4.0,
                }
            )
            tile.Add(Text{Class: "code", FontSize: 11.0, Content: key})
            tokenGrid.Add(tile)
        }
        tokensCard.Add(tokenGrid)
        main.Add(tokensCard)
    }

    private func buildModal(theme Theme, entry ThemeEntry) Blob {
        let dialog = Column{Class: "overlay", Width: 380.0, Padding: 20.0, Gap: 14.0,}
        dialog.Add(Text{Content: entry.Name, FontSize: 18.0, FontWeight: 600})
        dialog.Add(Text{Class: "muted", Content: "Overlay surface with themed scrim and modal focus scope."})
        let actions = Row{Width: Length.Percent(100.0), JustifyContent: JustifyContent.End, Gap: 8.0}
        actions.Add(
            Button{
                Class: "primary",
                OnClick: () -> {
                    modalOpen.Value = false
                },
                Text("Close"),
            }
        )
        dialog.Add(actions)
        return Portal{
            FocusScope: FocusScopeOptions{Modal: true},
            OnDismiss: _ -> {
                modalOpen.Value = false
            },
            JustifyContent: JustifyContent.Center,
            AlignItems: AlignItems.Center,
            dialog,
        }
    }
}
