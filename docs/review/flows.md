# Review flow map — ICollection-Extensions

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

ICollection-Extensions is one library, `Wolfgang.Extensions.ICollection`: a single static class, `ICollectionExtensions`, with eager mutation and query helpers over `ICollection<T>` (`AddRange`, `AddRangeIf`, `RemoveRange`, `RemoveWhere`, `ReplaceAll`, `AddIfNotContains`, `IsEmpty`, `IsNotEmpty`). The methods defer to the collection's own semantics (ADR 0002), snapshot `items` when it aliases the source (ADR 0003) and take fast paths only where the result is identical (ADR 0004). The library is small, so its flows are the method families below plus packaging and CI. The map describes `main` as it is now. Skipped as binary: `assets/icon.ico`, `assets/icon.png`, `docfx_project/apple-touch-icon.png`, `docfx_project/favicon.ico` (image files, counted in area 1 with 0 lines).

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | src-docs | `src/`, `examples/`, `samples/`, `benchmarks/`, `docs/`, `docfx_project/`, `changelog/`, `assets/`, root `*.md`, `LICENSE` | 63 | 5.1k |
| 2 | tests | `tests/` (unit, `Tests.Aot`, `Tests.Concurrency`, `Tests.DocExamples`, `Tests.Fuzz`) | 19 | 2.8k |
| 3 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `*.DotSettings`, `coverlet.runsettings`, `.gitleaks*`, `.semgrepignore`, `.gitattributes`, `.gitignore`, `.template-version`) | 70 | 15.2k (about 1.2k of it is the uv-compiled lock files in `.github/requirements/`) |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | arg-validation | Every public method throws `ArgumentNullException` with the right parameter name for a null `source`, `items` or `predicate`, before it reads or mutates anything. No other pre-check is added (no `IsReadOnly` check: a read-only receiver throws its own `NotSupportedException`, ADR 0002). |
| I2 | defer-to-collection | Equality, duplicates and removal come from the receiver's own members (`Contains`, `Remove`, `ISet<T>.Add`, its comparer). A `HashSet<T>` with a custom comparer behaves by that comparer. Nothing is culture-sensitive. |
| I3 | alias-safe | When `items` is the same object as `source`, `AddRange`, `AddRangeIf`, `RemoveRange` and `ReplaceAll` snapshot it first and give the documented result (append a copy, append the matching copy, empty, unchanged); `AddIfNotContains(IEnumerable<T>)` returns 0 (ADR 0003). No path enumerates a collection while mutating it. |
| I4 | fast-path-parity | Each fast path (`List<T>` capacity growth in `AddRange`, `HashSet<T>.RemoveWhere`, `ISet<T>.Add`, the index-based `RemoveWhereByIndex` / `CompactList` for `IList<T>` / `List<T>`) gives exactly the result of the generic path: same items, same order, same return count, predicate called once per item (ADR 0004). |
| I5 | single-enumeration | `items` is enumerated once. The predicate runs once per element. Return counts (`RemoveWhere`, `AddIfNotContains(IEnumerable<T>)`) equal the number of items actually removed or added. |
| I6 | thread-safety | No method is thread-safe beyond what the receiver is (ADR 0002); the docs say so, and `Tests.Concurrency` checks the claims made. |
| I7 | api-stability | Every public-surface change is tracked in `PublicAPI.Shipped.txt` / `PublicAPI.Unshipped.txt`, stays compatible with the package-validation baseline (`PackageValidationBaselineVersion`), and keeps `AssemblyVersion` at 1.0.0.0 (ADR 0001). |
| I8 | tfm-aot-parity | Behaviour is the same on every target framework (netstandard2.0 through net11.0). The package is `IsAotCompatible` / `IsTrimmable` and `Tests.Aot` proves it. Banned symbols (ADR 0005) hold. |
| I9 | docs-match | XML doc examples, README, docfx pages and the `examples/` projects compile and describe current behaviour (`Tests.DocExamples` compiles the doc examples). |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Floors (coverage, mutation, benchmark and shadow baselines) read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Bulk add | `ICollectionExtensions.AddRange` (null checks → alias snapshot → `List<T>` capacity fast path → `Add` loop) and `AddRangeIf` (null checks → alias snapshot → `items.Where(predicate)` → `Add`) | I1 I2 I3 I4 I5 |
| F2 | Bulk remove | `RemoveRange` (null checks → alias snapshot → `Remove` loop); `RemoveWhere` → `HashSet<T>.RemoveWhere` / `RemoveWhereByIndex` (`IList<T>`, `RemoveAt` with shifted index) → `CompactList` (`List<T>`, in-place compaction + `RemoveRange`) / generic `Where(...).ToList()` then `Remove` | I1 I2 I3 I4 I5 |
| F3 | Replace | `ReplaceAll` → null checks → alias snapshot → `Clear` → `AddRange` (F1) | I1 I3 I5 |
| F4 | Add if missing | `AddIfNotContains(T)` → `ISet<T>.Add` fast path / `Contains` then `Add`; `AddIfNotContains(IEnumerable<T>)` → `items.Count(source.AddIfNotContains)` | I1 I2 I3 I4 I5 |
| F5 | Emptiness queries | `IsEmpty` / `IsNotEmpty` → null check → `Count` | I1 I2 |
| F6 | Docs and examples | XML docs in `ICollectionExtensions.cs` → `Tests.DocExamples` (`DocExampleSource`, `DocExampleCompiler`) → README / `docfx_project/` / `examples/` projects → `docfx.yaml` | I9 |
| F7 | Packaging and release | `Directory.Build.*` → `Wolfgang.Extensions.ICollection.csproj` (TFMs, PublicAPI analyzers, package validation baseline, AOT/trim flags) → SourceLink / reproducible build → `changelog/unreleased` fragments (`scripts/changelog.ps1`) → `release.yaml`, `sbom.yaml`, `sourcelink.yaml`, `reproducible-build.yaml` | I7 I8 I10 |
| F8 | CI gates | `pr.yaml` stages and `scripts/build-pr.ps1` (incl. `tfm-parity.ps1`, `normalize-trx.py`), coverage (`coverlet.runsettings`), `stryker.yaml`, `fuzz.yaml`, `concurrency.yaml`, `aot-smoke.yaml`, `cross-platform-differential.yaml`, `build-all-versions.yaml`, `benchmarks.yaml` / `pr-benchmarks.yaml` (`compare-pr-benchmarks.py`), `shadow.yaml` (`samples/ShadowWorkloads` + `docs/shadow-baseline.json`), security scans (CodeQL, semgrep, scorecard, gitleaks, license audit, actions audit, `security-alerts.yml`), `protected-files.yaml` | I10 I8 |
