package Goo.Themes.Tests

import Goo
import Goo.Themes
import System
import System.Collections.Generic
import System.IO
import System.Linq
import System.Reflection
import PEReaderExtensions = System.Reflection.Metadata.PEReaderExtensions
import System.Reflection.PortableExecutable
import System.Text
import System.Xml.Linq
import Xunit

/// Checks the published assembly and its API documentation.
public open class PublicApiContractTests {
    /// Verifies that only the static Themes class is exported.
    @Fact
    public func AssemblyHasSingleNamespaceStaticThemesZeroProgramTypesAndZeroPublicFields() {
        let assembly = typeof(Themes).Assembly
        let exported = assembly.GetExportedTypes().OrderBy(t -> t.FullName, StringComparer.Ordinal).ToArray()
        Assert.Single(exported)
        let themesType = exported[0]
        Assert.Equal("Goo.Themes.Themes", themesType.FullName)
        Assert.Equal("Goo.Themes", themesType.Namespace)
        Assert.True(themesType.IsAbstract && themesType.IsSealed, "Themes must be a CLR static class.")
        Assert.Empty(themesType.GetConstructors(BindingFlags.Public | BindingFlags.Instance))
        for type in exported {
            Assert.False(type.Name == "<Program>", "Exported unspeakable <Program> type: ${type.FullName}")
            let publicFields = type.GetFields(
                BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static | BindingFlags.DeclaredOnly
            )
            Assert.Empty(publicFields)
        }
    }

    /// Requires a summary for every public API member.
    @Fact
    public func XmlDocumentationCoversAllPublicTypesPropertiesAndMethods() {
        let dllPath = typeof(Themes).Assembly.Location
        let xmlPath = Path.ChangeExtension(dllPath, ".xml")
        Assert.True(File.Exists(xmlPath), "Missing XML documentation at $xmlPath")
        let doc = XDocument.Load(xmlPath)
        let summaries = HashSet[string](StringComparer.Ordinal)
        for member in doc.Descendants("member") {
            if let name = member.Attribute("name")?.Value {
                let summary = member.Element("summary")?.Value?.Trim() ?? ""
                if !String.IsNullOrWhiteSpace(summary) {
                    summaries.Add(name)
                }
            }
        }
        let missing = List[string]()
        let flags = BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static | BindingFlags.DeclaredOnly
        for type in typeof(Themes).Assembly.GetExportedTypes().OrderBy(t -> t.FullName, StringComparer.Ordinal) {
            let typeId = "T:${type.FullName}"
            if !summaries.Contains(typeId) {
                missing.Add(typeId)
            }
            for propInfo in type.GetProperties(flags) {
                let propId = "P:${type.FullName}.${propInfo.Name}"
                if !summaries.Contains(propId) {
                    missing.Add(propId)
                }
            }
            for methodInfo in type.GetMethods(flags) {
                if methodInfo.IsSpecialName {
                    continue
                }
                let paramTypes = methodInfo.GetParameters().Select(p -> p.ParameterType.FullName).ToArray()
                let methodId = if paramTypes.Length == 0 {
                    "M:${type.FullName}.${methodInfo.Name}"
                } else {
                    "M:${type.FullName}.${methodInfo.Name}(${String.Join(",", paramTypes)})"
                }
                if !summaries.Contains(methodId) {
                    missing.Add(methodId)
                }
            }
        }
        Assert.Empty(missing)
    }

    /// Compares the public signatures of both target frameworks.
    @Fact
    public func MultiTargetMetadataMatchesAcrossNet10AndNet11() {
        let repoRoot = findRepoRoot()
        let config = typeof(Themes)
            .Assembly
            .Location
            .Contains("${Path.DirectorySeparatorChar}Release${Path.DirectorySeparatorChar}") ? "Release": "Debug"
        let net10 = Path.Combine(repoRoot, "src/Goo.Themes/bin", config, "net10.0/Goo.Themes.dll")
        let net11 = Path.Combine(repoRoot, "src/Goo.Themes/bin", config, "net11.0/Goo.Themes.dll")
        if !File.Exists(net10) || !File.Exists(net11) {
            return
        }
        Assert.Equal(describeMetadataSurface(net10), describeMetadataSurface(net11))
    }

    /// Detects changes to the approved public API.
    @Fact
    public func PublicApiMatchesApprovedBaseline() {
        let actual = String.Join('\n', describeMetadataSurface(typeof(Themes).Assembly.Location)) + "\n"
        let sourceBaseline = Path.Combine(findRepoRoot(), "tests/Goo.Themes.Tests/PublicApi.approved.txt")
        if Environment.GetEnvironmentVariable("GOO_THEMES_UPDATE_API") == "1" {
            File.WriteAllText(sourceBaseline, actual, UTF8Encoding(false))
            return
        }
        Assert.True(File.Exists(sourceBaseline), "Missing PublicApi.approved.txt at $sourceBaseline")
        let approved = File.ReadAllText(sourceBaseline)
        Assert.Equal(approved, actual)
    }

    shared {
        private func findRepoRoot() string {
            var dir = DirectoryInfo(AppContext.BaseDirectory)
            while !File.Exists(Path.Combine(dir.FullName, "Goo.Themes.slnx")) {
                dir = dir.Parent ?? throw DirectoryNotFoundException("Goo.Themes.slnx not found.")
            }
            return dir.FullName
        }

        private func describeMetadataSurface(assemblyPath string)[]string {
            let entries = List[string]()
            using let stream = File.OpenRead(assemblyPath)
            using let pe = PEReader(stream)
            let metadata = PEReaderExtensions.GetMetadataReader(pe)
            for handle in metadata.TypeDefinitions {
                let type = metadata.GetTypeDefinition(handle)
                let vis = type.Attributes & TypeAttributes.VisibilityMask
                if vis != TypeAttributes.Public {
                    continue
                }
                let fullName = "${metadata.GetString(type.Namespace)}.${metadata.GetString(type.Name)}"
                entries.Add("type|$fullName")
                for methodHandle in type.GetMethods() {
                    let method = metadata.GetMethodDefinition(methodHandle)
                    let access = method.Attributes & MethodAttributes.MemberAccessMask
                    if access == MethodAttributes.Public {
                        let name = metadata.GetString(method.Name)
                        let sig = Convert.ToHexString(metadata.GetBlobBytes(method.Signature))
                        entries.Add("method|$fullName|$name|${method.GetParameters().Count}|$sig")
                    }
                }
                for fieldHandle in type.GetFields() {
                    let field = metadata.GetFieldDefinition(fieldHandle)
                    let access = field.Attributes & FieldAttributes.FieldAccessMask
                    if access == FieldAttributes.Public {
                        entries.Add("field|$fullName|${metadata.GetString(field.Name)}")
                    }
                }
                for propHandle in type.GetProperties() {
                    let propDef = metadata.GetPropertyDefinition(propHandle)
                    entries.Add("property|$fullName|${metadata.GetString(propDef.Name)}")
                }
            }
            return entries.OrderBy(e -> e, StringComparer.Ordinal).ToArray()
        }
    }
}
