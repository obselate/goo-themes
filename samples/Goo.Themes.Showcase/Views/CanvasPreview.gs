package Goo.Themes.Showcase.Views

import Goo

internal sealed class CanvasPreview : Cell {
    private let selection State[int32] = State[int32](2)

    protected override func Build() Blob {
        let theme = Theme.Read()
        let sliding = theme?.Classes.ContainsKey("indicator") ?? false
        let ratios = []string{"1:1", "4:3", "16:9"}
        let widths = []float64{96.0, 112.0, 128.0}
        let heights = []float64{96.0, 84.0, 72.0}
        let selected = selection.Value
        let choices = Row{Gap: sliding ? 0.0: 10.0}
        if sliding {
            choices.BackgroundColor = theme?.GetColor("sunken")
            choices.BorderRadius = 24.0
            choices.Padding = 4.0
            choices.Add(
                Container{
                    Class: "indicator",
                    Position: PositionType.Absolute,
                    Left: 4.0 + float64(selected) * 80.0,
                    Top: 4.0,
                    Width: 80.0,
                    Height: 40.0,
                }
            )
        }
        for i in 0 ... ratios.Length {
            let index = i
            choices.Add(
                Button{
                    Class: sliding ? "segment": i == selected ? "selected": "",
                    Width: 80.0,
                    Height: 40.0,
                    Accessibility: Accessibility{Name: ratios[i], Selected: i == selected},
                    OnClick: () -> {
                        selection.Value = index
                    },
                    Text{Content: ratios[i], FontWeight: i == selected ? 600: 500},
                }
            )
        }
        return Row{
            Class: "card",
            Width: Length.Percent(100.0),
            FlexWrap: FlexWrap.Wrap,
            AlignItems: AlignItems.Center,
            Gap: 24.0,
            Row{
                Class: "display",
                Width: 194.0,
                Height: 130.0,
                AlignItems: AlignItems.Center,
                JustifyContent: JustifyContent.Center,
                Container{Class: "preview", Width: widths[selected], Height: heights[selected]},
            },
            Column{Gap: 14.0, Text{Content: "Canvas size", FontSize: 18.0, FontWeight: 600}, choices,},
        }
    }
}
