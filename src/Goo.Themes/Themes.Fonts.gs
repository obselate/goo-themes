package Goo.Themes

import Goo
import System
import System.IO

/// Built-in cascading Goo themes and theme modifiers.
public shared partial class Themes {
    private let fontGate object = Object()
    private var cachedBundledFonts[]?FontSource

    internal func BundledFonts()[]FontSource {
        if let existing = cachedBundledFonts {
            return existing
        }
        lock (fontGate) {
            if let existing = cachedBundledFonts {
                return existing
            }
            let sansBytes = loadEmbeddedFontBytes("Goo.Themes.Fonts.VendSans-VariableFont_wght.ttf")
            let monoBytes = loadEmbeddedFontBytes("Goo.Themes.Fonts.JetBrainsMono-VariableFont_wght.ttf")
            let weights = []int32{400, 500, 600, 700}
            let result = [weights.Length * 2]FontSource
            var index = 0
            for weight in weights {
                result[index] = FontSource.FromMemory(
                    "Vend Sans",
                    sansBytes,
                    weight,
                    false,
                    0,
                    []FontVariation{FontVariation("wght", float32(weight))}
                )
                index++
            }
            for weight in weights {
                result[index] = FontSource.FromMemory(
                    "JetBrains Mono",
                    monoBytes,
                    weight,
                    false,
                    0,
                    []FontVariation{FontVariation("wght", float32(weight))}
                )
                index++
            }
            cachedBundledFonts = result
            return result
        }
    }

    private func loadEmbeddedFontBytes(resourceName string)[]uint8 {
        using let stream = typeof(Themes).Assembly.GetManifestResourceStream(resourceName)
        ?? throw InvalidOperationException("Missing embedded theme font resource: " + resourceName)
        using let buffer = MemoryStream()
        stream.CopyTo(buffer)
        return buffer.ToArray()
    }
}
