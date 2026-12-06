#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

dotnet restore Goo.Themes.slnx --locked-mode
dotnet build Goo.Themes.slnx -c Release --no-restore --nologo
dotnet pack src/Goo.Themes/Goo.Themes.gsproj -c Release --no-build --no-restore -o artifacts/packages
python3 scripts/verify-package.py
version="$(dotnet msbuild src/Goo.Themes/Goo.Themes.gsproj -getProperty:Version -nologo)"
dotnet restore tests/Goo.Themes.PackageSmoke/Goo.Themes.PackageSmoke.gsproj --locked-mode
dotnet run --project tests/Goo.Themes.PackageSmoke/Goo.Themes.PackageSmoke.gsproj \
  -c Release --no-restore

(
  cd artifacts/packages
  sha256sum "Goo.Themes.$version.nupkg" > SHA256SUMS
)

git diff --check
