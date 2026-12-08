window.BENCHMARK_DATA = {
  "lastUpdate": 1796759898208,
  "repoUrl": "https://github.com/Chris-Wolfgang/ICollection-Extensions",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "dd7837b454ad6dae8593cf79b6e33b0cae538200",
          "message": "benchmarks.yaml: fix workflow validation — move hashFiles() out of job-level if\n\nGitHub's expression evaluator rejects hashFiles() in a job-level\n'if:' condition with 'Unrecognized function: hashFiles'. The\nfunction is only valid in step-level 'if:' and 'with:' expressions.\nEvery push to main since the workflow shipped failed at parse time\n(0 jobs run, no logs, 'workflow file issue' in the UI).\n\nReplaced the job-level guard with:\n1. A 'Detect benchmark project' step that uses plain bash + [ -f \"…\" ]\n   to set 'exists=true|false' as a step output.\n2. Step-level 'if: steps.detect.outputs.exists == \"true\"' on every\n   subsequent step.\n\nWhen the benchmark project isn't present the job still completes\ngreen (all subsequent steps skipped, ::notice:: emitted).\n\nAlso added a comment block in the workflow explaining the\nhashFiles-at-job-level pitfall so a future contributor doesn't\nreintroduce the same parse failure.",
          "timestamp": "2026-05-31T23:45:50Z",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/dd7837b454ad6dae8593cf79b6e33b0cae538200"
        },
        "date": 1780271287041,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 2492.3515605926514,
            "unit": "ns",
            "range": "± 8.130913682992775"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 11096.889892578125,
            "unit": "ns",
            "range": "± 156.74464017822723"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0003931062916914622,
            "unit": "ns",
            "range": "± 0.00036129480490832035"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.0016666166484355927,
            "unit": "ns",
            "range": "± 0.0006475377203428368"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.00036523987849553424,
            "unit": "ns",
            "range": "± 0.0002086406955926646"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.0027259389559427896,
            "unit": "ns",
            "range": "± 0.00016817221319307465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c96f3a276202f9fa27200e585afd211c7c94aa8a",
          "message": "Merge pull request #145 from Chris-Wolfgang/fix/benchmarks-hashfiles-job-level\n\nfix(ci): benchmarks.yaml — hashFiles() at job-level if breaks workflow parse",
          "timestamp": "2026-05-31T19:50:15-04:00",
          "tree_id": "0b7b642ce3fc1ea34f8ee71b6a36f190fdd159f2",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/c96f3a276202f9fa27200e585afd211c7c94aa8a"
        },
        "date": 1780271557823,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1155.6133778889973,
            "unit": "ns",
            "range": "± 4.44670194326183"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13311.983184814453,
            "unit": "ns",
            "range": "± 244.90213138201108"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.3353978556891282,
            "unit": "ns",
            "range": "± 0.0018828185061436783"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.3495696981747945,
            "unit": "ns",
            "range": "± 0.0017592185307739297"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4858c0cecb9280d4e46930a86eb9501f5ce53dc0",
          "message": "Merge pull request #148 from Chris-Wolfgang/fix/build-hygiene\n\nRollup: build hygiene + test cleanup + XML docs + examples + canonical workflow tweaks",
          "timestamp": "2026-06-01T21:12:50-04:00",
          "tree_id": "d6e8c23933686079899e7be08b56100e9f9a23b9",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/4858c0cecb9280d4e46930a86eb9501f5ce53dc0"
        },
        "date": 1780362936869,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1188.8000882466633,
            "unit": "ns",
            "range": "± 6.463009679706386"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13458.017669677734,
            "unit": "ns",
            "range": "± 76.10448791900393"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.33591917902231216,
            "unit": "ns",
            "range": "± 0.0010359936303535589"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.35076095908880234,
            "unit": "ns",
            "range": "± 0.001444864997181056"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8cdf03c21faed7d790973fc6d6483ce537e3f55",
          "message": "Merge pull request #157 from Chris-Wolfgang/stack/benchmark-coverage\n\nbenchmarks: cover the 6 missing public methods",
          "timestamp": "2026-06-01T21:29:33-04:00",
          "tree_id": "056cfc1b8bee3418b7f997648a58b0e65050dec4",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/d8cdf03c21faed7d790973fc6d6483ce537e3f55"
        },
        "date": 1780363991454,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 2581.645595550537,
            "unit": "ns",
            "range": "± 4.554548038595373"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13138.30800374349,
            "unit": "ns",
            "range": "± 115.10855158363023"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0003443285822868347,
            "unit": "ns",
            "range": "± 0.00030829312113697356"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.006571220854918162,
            "unit": "ns",
            "range": "± 0.00788155148576164"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0000144404669602712,
            "unit": "ns",
            "range": "± 0.00002501162246020942"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.004632617036501567,
            "unit": "ns",
            "range": "± 0.006226291877450644"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 44839.90928141276,
            "unit": "ns",
            "range": "± 59.4112460919562"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 19199.86829630534,
            "unit": "ns",
            "range": "± 162.66838209619806"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3638.549067179362,
            "unit": "ns",
            "range": "± 13.432111562737981"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 2029.6561101277669,
            "unit": "ns",
            "range": "± 42.95552395651018"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 9702.036885579428,
            "unit": "ns",
            "range": "± 22.471177647473496"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 28370.751047770184,
            "unit": "ns",
            "range": "± 31.553236286012826"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 2707.5427843729653,
            "unit": "ns",
            "range": "± 4.926887602947151"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 30879.451090494793,
            "unit": "ns",
            "range": "± 307.18155114409217"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 12752.000508626303,
            "unit": "ns",
            "range": "± 41.51292833872464"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 24714.898468017578,
            "unit": "ns",
            "range": "± 38.27995162883487"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 15207.835866292318,
            "unit": "ns",
            "range": "± 251.40876092598046"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 27019.372884114582,
            "unit": "ns",
            "range": "± 60.29836998521603"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "9b1b3d0d951b1abc8dfa5444ec96c7e4b7b98865",
          "message": "Address Copilot on #158: fix DOCFX-VERSION-PICKER deploy flow + icon.ico CHANGELOG entry\n\nTwo findings:\n\n1. docs/DOCFX-VERSION-PICKER.md 'How it gets to gh-pages' diagram\n   claimed 'push to main / release tag' triggers docfx.yaml. In\n   reality docfx.yaml only has workflow_call (invoked by release.yaml\n   after a GitHub Release is published) and workflow_dispatch\n   (manual). Reworked the diagram to show the actual chain\n   (Release published → release.yaml → docfx.yaml) and added an\n   explicit note that a plain push to main does NOT redeploy docs.\n\n2. CHANGELOG [0.3.1] said 'assets/icon.ico — moved out of the src\n   project directory'. The icon is actually still at\n   src/.../icon.ico (referenced by <ApplicationIcon> and packed via\n   <Content Include='icon.ico'/>) — the assets/icon.ico is an\n   additional fleet-asset copy, not a relocation. Reworded the\n   bullet to describe the actual change accurately.",
          "timestamp": "2026-06-01T22:03:35-04:00",
          "tree_id": "ce98c522da9f7d755574b60f1e7abacb622d47da",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/9b1b3d0d951b1abc8dfa5444ec96c7e4b7b98865"
        },
        "date": 1780366053826,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1137.3834438323975,
            "unit": "ns",
            "range": "± 4.753526819663082"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13061.87538655599,
            "unit": "ns",
            "range": "± 105.48619534550512"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.11459797248244286,
            "unit": "ns",
            "range": "± 0.0015375347061583843"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.33570606634020805,
            "unit": "ns",
            "range": "± 0.0027583827731353233"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.35298336669802666,
            "unit": "ns",
            "range": "± 0.0014725378495719535"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 49283.12422688802,
            "unit": "ns",
            "range": "± 103.81450397036946"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 18666.505696614582,
            "unit": "ns",
            "range": "± 53.14806166334312"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3300.9564170837402,
            "unit": "ns",
            "range": "± 8.014784161832667"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 995.8470331827799,
            "unit": "ns",
            "range": "± 2.4150101479894004"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10597.036692301432,
            "unit": "ns",
            "range": "± 33.506728722014294"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34235.933766682945,
            "unit": "ns",
            "range": "± 139.39928002042654"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1247.0608558654785,
            "unit": "ns",
            "range": "± 20.610115796928596"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 28630.81478881836,
            "unit": "ns",
            "range": "± 171.08137406748375"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 9863.388061523438,
            "unit": "ns",
            "range": "± 74.66774753033384"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34432.931884765625,
            "unit": "ns",
            "range": "± 103.58621304445742"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 12610.656168619791,
            "unit": "ns",
            "range": "± 111.11265159711196"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37013.573486328125,
            "unit": "ns",
            "range": "± 139.98686506801135"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "740d89a387773a5fcb15d899cc4000abc9d10c68",
          "message": "Merge pull request #195 from Chris-Wolfgang/dependabot/github_actions/github-actions-39b8605068\n\nbuild(deps): bump the github-actions group across 1 directory with 2 updates",
          "timestamp": "2026-06-28T12:08:56-04:00",
          "tree_id": "7c4bcf09ba6671b71c53e94dd74e629e695143df",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/740d89a387773a5fcb15d899cc4000abc9d10c68"
        },
        "date": 1782663179689,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1241.7535184224446,
            "unit": "ns",
            "range": "± 11.18183281371871"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 14470.225026448568,
            "unit": "ns",
            "range": "± 116.93967430644825"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.37481821080048877,
            "unit": "ns",
            "range": "± 0.020151835089540666"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.36953609933455783,
            "unit": "ns",
            "range": "± 0.010010263801279621"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 48877.08894856771,
            "unit": "ns",
            "range": "± 341.6412014758815"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 20122.938069661457,
            "unit": "ns",
            "range": "± 195.82739512464187"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3424.3128623962402,
            "unit": "ns",
            "range": "± 15.024783236979294"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 980.8005199432373,
            "unit": "ns",
            "range": "± 2.5760293989821026"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 11335.007125854492,
            "unit": "ns",
            "range": "± 36.26076575193687"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34290.20711263021,
            "unit": "ns",
            "range": "± 175.28187394656297"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1347.4226245880127,
            "unit": "ns",
            "range": "± 0.25403596279617296"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 30826.988708496094,
            "unit": "ns",
            "range": "± 398.50175348014744"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 11775.595456441244,
            "unit": "ns",
            "range": "± 201.52943814932422"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34611.68125406901,
            "unit": "ns",
            "range": "± 16.971922379260292"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 13753.001917521158,
            "unit": "ns",
            "range": "± 19.657704434944456"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 36725.21938069662,
            "unit": "ns",
            "range": "± 88.2131343451212"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c415fcfc77b6ff17c365c4790c3068f5fb28bf73",
          "message": "Merge pull request #209 from Chris-Wolfgang/dependabot/github_actions/github-actions-b93e283e24\n\nbuild(deps): bump the github-actions group across 1 directory with 2 updates",
          "timestamp": "2026-07-24T15:05:15-04:00",
          "tree_id": "bd80b3abd592d5fe84fd86e266fdc80d3365a3c5",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/c415fcfc77b6ff17c365c4790c3068f5fb28bf73"
        },
        "date": 1784920164160,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 938.9230782190958,
            "unit": "ns",
            "range": "± 4.385331598339529"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 10483.224746704102,
            "unit": "ns",
            "range": "± 712.0676126515874"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.00025982223451137543,
            "unit": "ns",
            "range": "± 0.0003493423329010448"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.22984447330236435,
            "unit": "ns",
            "range": "± 0.0007235518238219014"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 25763.21169535319,
            "unit": "ns",
            "range": "± 843.1055336788546"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 13073.556020100912,
            "unit": "ns",
            "range": "± 467.6330191105311"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2202.7637367248535,
            "unit": "ns",
            "range": "± 34.78236013856354"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 568.5980237325033,
            "unit": "ns",
            "range": "± 1.6159060880089324"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 6803.904139200847,
            "unit": "ns",
            "range": "± 39.51814749460871"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 20316.242685953777,
            "unit": "ns",
            "range": "± 64.47261683762969"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1029.45560836792,
            "unit": "ns",
            "range": "± 53.70628310411717"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 22348.402262369793,
            "unit": "ns",
            "range": "± 424.2972453547993"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 8003.418813069661,
            "unit": "ns",
            "range": "± 849.2746849103908"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 23009.737263997395,
            "unit": "ns",
            "range": "± 116.38089176641766"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 9487.732955932617,
            "unit": "ns",
            "range": "± 641.0776162348845"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 24683.79212443034,
            "unit": "ns",
            "range": "± 804.8034720380498"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a62f54305419fb77ae807c761a371f88a1d681e6",
          "message": "Merge pull request #223 from Chris-Wolfgang/dependabot/github_actions/github-actions-62a81b8036\n\nbuild(deps): bump the github-actions group with 2 updates",
          "timestamp": "2026-09-05T11:10:28-04:00",
          "tree_id": "818c02b411c1a3af007f4baba1aa481bfe86f5bb",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/a62f54305419fb77ae807c761a371f88a1d681e6"
        },
        "date": 1788621258994,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1233.867129643758,
            "unit": "ns",
            "range": "± 16.879801134553457"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 14467.990987141928,
            "unit": "ns",
            "range": "± 98.04578488337611"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.006232369691133499,
            "unit": "ns",
            "range": "± 0.010794780956595572"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.3010370321571827,
            "unit": "ns",
            "range": "± 0.0016551973603201903"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0018050186336040497,
            "unit": "ns",
            "range": "± 0.0031263839820107656"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.2777000156541665,
            "unit": "ns",
            "range": "± 0.006944890105286156"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 48928.60951741537,
            "unit": "ns",
            "range": "± 188.5541398116149"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 19798.980010986328,
            "unit": "ns",
            "range": "± 111.11157938509996"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3442.9979527791343,
            "unit": "ns",
            "range": "± 23.008127498352756"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 980.5927028656006,
            "unit": "ns",
            "range": "± 3.0104579010138526"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 11005.142331441244,
            "unit": "ns",
            "range": "± 43.91601899456783"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34445.82572428385,
            "unit": "ns",
            "range": "± 182.4848776845014"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1349.4407501220703,
            "unit": "ns",
            "range": "± 4.832011192270748"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 31217.029154459637,
            "unit": "ns",
            "range": "± 377.7946175524995"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 10811.07731628418,
            "unit": "ns",
            "range": "± 96.9479453283658"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34656.266428629555,
            "unit": "ns",
            "range": "± 74.4686961032079"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 13683.01161702474,
            "unit": "ns",
            "range": "± 120.99619263704342"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 38714.02755737305,
            "unit": "ns",
            "range": "± 231.69872432566112"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "321c12f173485340ff01d112464b789fd393a8ea",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#235)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n4 already exact, 40 line(s) rewritten, 39 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T23:19:10-04:00",
          "tree_id": "36cca4d309c8ff8701fc45603989adc4a0e9eafa",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/321c12f173485340ff01d112464b789fd393a8ea"
        },
        "date": 1789615370697,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1205.9031066894531,
            "unit": "ns",
            "range": "± 13.383807024170288"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13378.764439900717,
            "unit": "ns",
            "range": "± 408.21797829456966"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0010537455479303996,
            "unit": "ns",
            "range": "± 0.0018251408272649575"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.30560848116874695,
            "unit": "ns",
            "range": "± 0.003842824259944743"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.03904416784644127,
            "unit": "ns",
            "range": "± 0.03424079481146526"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.3314150497317314,
            "unit": "ns",
            "range": "± 0.06709371064334294"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 49028.89604695638,
            "unit": "ns",
            "range": "± 83.44310812337919"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 18627.71288553874,
            "unit": "ns",
            "range": "± 166.20787840888366"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3653.0591049194336,
            "unit": "ns",
            "range": "± 38.12637146721216"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 979.8745708465576,
            "unit": "ns",
            "range": "± 3.308166694554562"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10905.31337483724,
            "unit": "ns",
            "range": "± 145.48671606035296"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34731.60516357422,
            "unit": "ns",
            "range": "± 165.2005592866473"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1245.1898708343506,
            "unit": "ns",
            "range": "± 2.1214709608237357"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 27942.059244791668,
            "unit": "ns",
            "range": "± 177.57051740103316"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 9924.887903849283,
            "unit": "ns",
            "range": "± 248.00425426958947"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34533.72985839844,
            "unit": "ns",
            "range": "± 113.07440880936956"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 13186.240463256836,
            "unit": "ns",
            "range": "± 93.24449959452382"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37550.46643066406,
            "unit": "ns",
            "range": "± 57.44219414687198"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4b4cd47732cb8efe5311186697eca05b8a02c01",
          "message": "chore(deps): bump the github-actions group with 4 updates (#268)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/v1.22.1...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T18:18:36-04:00",
          "tree_id": "1dec0efcd33c289c1f25244435fafe88d2d40da3",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/e4b4cd47732cb8efe5311186697eca05b8a02c01"
        },
        "date": 1790115745118,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1155.8267701466877,
            "unit": "ns",
            "range": "± 9.166942430958528"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 12945.234909057617,
            "unit": "ns",
            "range": "± 75.44387470300742"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.3136371932923794,
            "unit": "ns",
            "range": "± 0.010695197968149458"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.007145015522837639,
            "unit": "ns",
            "range": "± 0.010820379672582231"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.3089463822543621,
            "unit": "ns",
            "range": "± 0.009314481211693789"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 49881.93715413412,
            "unit": "ns",
            "range": "± 1908.6794245347264"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 19120.779490152996,
            "unit": "ns",
            "range": "± 58.017962518576105"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3393.4640922546387,
            "unit": "ns",
            "range": "± 24.436754426385146"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 979.437614440918,
            "unit": "ns",
            "range": "± 2.461221605178636"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10693.93121846517,
            "unit": "ns",
            "range": "± 61.4393612961029"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34516.01123046875,
            "unit": "ns",
            "range": "± 137.58879503680802"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1262.1357981363933,
            "unit": "ns",
            "range": "± 1.828254591713443"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 28923.686767578125,
            "unit": "ns",
            "range": "± 352.64734853982765"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 9834.037348429361,
            "unit": "ns",
            "range": "± 117.16843627920142"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34571.63668823242,
            "unit": "ns",
            "range": "± 66.7592461161699"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 12698.26340230306,
            "unit": "ns",
            "range": "± 201.52941027194572"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37697.54026285807,
            "unit": "ns",
            "range": "± 181.24751929826175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05d575c715c2d27b661ba1dd0e444b9dd840388a",
          "message": "fix(code-scanning): remove redundant usings in benchmarks (#273)\n\n* fix(code-scanning): remove redundant using directives\n\nThe library enabled ImplicitUsings only on net8.0+, so InspectCode's\nnet8.0 slice flagged the explicit System / System.Collections.Generic /\nSystem.Linq usings as redundant, while netstandard2.0/2.1 still need\nthem. Drop the conditional ImplicitUsings block so every TFM compiles\nfrom the same explicit usings. In the benchmarks project, remove the\nunused `using System;` and the `using Wolfgang.Extensions.ICollection;`\nthat the enclosing child namespace already brings into scope.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* revert: restore net8.0+ ImplicitUsings in the library project\n\nDropping the conditional ImplicitUsings did not clear InspectCode's\nRedundantUsingDirective findings on ICollectionExtensions.cs (reproduced\nlocally with jb inspectcode). Deleting those usings breaks every TFM\n(80 errors: CS0307, `ICollection<T>` resolves to the enclosing\nWolfgang.Extensions.ICollection namespace), so the findings are false\npositives and the csproj change was not needed. This PR now only cleans\nup the benchmarks file.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T09:41:05-04:00",
          "tree_id": "36ef5e84b5a47c085935729702b8021193fd97f8",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/05d575c715c2d27b661ba1dd0e444b9dd840388a"
        },
        "date": 1790603107538,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1027.9054018656414,
            "unit": "ns",
            "range": "± 46.750936888392765"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 11697.502329508463,
            "unit": "ns",
            "range": "± 212.3444388663467"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.00023442630966504416,
            "unit": "ns",
            "range": "± 0.00020702255457280384"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.00022330693900585175,
            "unit": "ns",
            "range": "± 0.00038677896404081956"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.007107571388284366,
            "unit": "ns",
            "range": "± 0.011340844954110465"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 43056.58917236328,
            "unit": "ns",
            "range": "± 145.48090724333815"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 15848.196584065756,
            "unit": "ns",
            "range": "± 104.07595965767723"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2638.1303367614746,
            "unit": "ns",
            "range": "± 19.24316109085092"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 773.6833759943644,
            "unit": "ns",
            "range": "± 0.7490044487566678"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 8426.279396057129,
            "unit": "ns",
            "range": "± 45.11485535335765"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 25712.084554036457,
            "unit": "ns",
            "range": "± 38.1644264339195"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1106.7001450856526,
            "unit": "ns",
            "range": "± 23.618022404345737"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 25441.06657918294,
            "unit": "ns",
            "range": "± 779.5123782711004"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 7637.863057454427,
            "unit": "ns",
            "range": "± 98.2303109240275"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 27211.814565022785,
            "unit": "ns",
            "range": "± 78.41865641420883"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 11657.881368001303,
            "unit": "ns",
            "range": "± 152.9161811791308"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 27569.609049479168,
            "unit": "ns",
            "range": "± 91.91982644705845"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b862d0e8889adc103b565c6e94a3ca328e8c00cd",
          "message": "chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#276)\n\nRemove ImplicitUsings (src net8+/net9/net10 slices, tests all TFMs) and the\n<Using Include=\"Xunit\" /> global using from the test project, and declare the\nusings each file needs explicitly, so the directives are required on every TFM\nand single-slice InspectCode analysis stops flagging them as redundant.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T10:02:26-04:00",
          "tree_id": "5534f2eeba0836dbe39ae98add73345f4990bdf0",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/b862d0e8889adc103b565c6e94a3ca328e8c00cd"
        },
        "date": 1790604391982,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1244.2379140853882,
            "unit": "ns",
            "range": "± 18.206294743663765"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13983.893193562826,
            "unit": "ns",
            "range": "± 122.65618089327559"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.003045563896497091,
            "unit": "ns",
            "range": "± 0.0029090573219704365"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.17247491578261057,
            "unit": "ns",
            "range": "± 0.004620322611020965"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0016998468587795894,
            "unit": "ns",
            "range": "± 0.0010986758044939156"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.30811697368820506,
            "unit": "ns",
            "range": "± 0.02486098169759051"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 49082.10119628906,
            "unit": "ns",
            "range": "± 185.2332313586861"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 19850.71080525716,
            "unit": "ns",
            "range": "± 228.40938053655628"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3498.2467905680337,
            "unit": "ns",
            "range": "± 45.92281006756551"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 981.8379287719727,
            "unit": "ns",
            "range": "± 3.410233786745921"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10991.673044840494,
            "unit": "ns",
            "range": "± 85.01510151191576"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 34471.524729410805,
            "unit": "ns",
            "range": "± 93.08112981181863"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1367.564805984497,
            "unit": "ns",
            "range": "± 46.388570165655295"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 29636.37793477376,
            "unit": "ns",
            "range": "± 48.5540673639961"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 10776.0519917806,
            "unit": "ns",
            "range": "± 380.2339901159233"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34675.781870524086,
            "unit": "ns",
            "range": "± 108.51629031724963"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 13216.48110961914,
            "unit": "ns",
            "range": "± 84.07242872758025"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37732.69069417318,
            "unit": "ns",
            "range": "± 69.6778422046817"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79077ca33c179e1270d18dfa5a5eedeb963527e4",
          "message": "docs: reproducible-build manifest, SOURCE_DATE_EPOCH packing and third-party attestations (#187) (#368)\n\ndocs/REPRODUCIBLE-BUILD.md now describes the per-release\nreproducible-build-manifest.json (fields, and a jq | sha256sum -c check),\nsays to install the manifest's exact SDK, packs with SOURCE_DATE_EPOCH in\nUTC so a rebuilt .nupkg can match the GitHub Release asset byte for byte\n(nuget.org's copy carries a repository signature), and documents how a\nthird party writes, signs and uploads a rebuild-verification statement.\nThe \"Not yet provided\" section is replaced.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T21:50:19-05:00",
          "tree_id": "9ba01d101eee1081b5132837cc19f6306f4da063",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/79077ca33c179e1270d18dfa5a5eedeb963527e4"
        },
        "date": 1793760877935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1128.0346768697102,
            "unit": "ns",
            "range": "± 4.594524833114716"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13274.283027648926,
            "unit": "ns",
            "range": "± 79.00926095766523"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0003398917615413666,
            "unit": "ns",
            "range": "± 0.0005887098000637323"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.38443636521697044,
            "unit": "ns",
            "range": "± 0.003837263152675231"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0015199203044176102,
            "unit": "ns",
            "range": "± 0.002273501137241"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.16104449952642122,
            "unit": "ns",
            "range": "± 0.003897028983443"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 37534.41368611654,
            "unit": "ns",
            "range": "± 153.00646072270126"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 18457.473083496094,
            "unit": "ns",
            "range": "± 92.83130036123426"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3193.7630500793457,
            "unit": "ns",
            "range": "± 9.73543523361419"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 995.9074923197428,
            "unit": "ns",
            "range": "± 2.6093606572697117"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10519.769022623697,
            "unit": "ns",
            "range": "± 16.272693396446257"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 29311.087331136066,
            "unit": "ns",
            "range": "± 214.50024521537074"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1203.008337656657,
            "unit": "ns",
            "range": "± 4.964974906576133"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 28272.550699869793,
            "unit": "ns",
            "range": "± 99.44290997654228"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 9951.407043457031,
            "unit": "ns",
            "range": "± 78.5153046756068"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34389.95139567057,
            "unit": "ns",
            "range": "± 67.30622363652043"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 12496.305867513021,
            "unit": "ns",
            "range": "± 61.161177193020556"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37375.073974609375,
            "unit": "ns",
            "range": "± 283.50428465118455"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "115eda92fe4c9fee827f1b43dc1f2b0fdef83d52",
          "message": "test: compile every XML-doc <example> block (Tests.DocExamples) (#327)\n\nNew net10.0 test project that extracts each <example><code> block from\nsrc/Wolfgang.Extensions.ICollection/*.cs, wraps it in a method body with\nthe standard usings, and compiles it with Roslyn against the real\nlibrary assembly. Ported from IAsyncEnumerable-Extensions' DocExamples\nsuite; floor guard of 3 examples so the theory cannot pass vacuously.\n\nRefs #174\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-04T13:04:18-05:00",
          "tree_id": "d22059bca40ef38858c310c898de19df9f7467f0",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/115eda92fe4c9fee827f1b43dc1f2b0fdef83d52"
        },
        "date": 1793815836874,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1023.2132294972738,
            "unit": "ns",
            "range": "± 2.866997550469729"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 11719.362269083658,
            "unit": "ns",
            "range": "± 49.975007808894055"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0002552842100461324,
            "unit": "ns",
            "range": "± 0.00044216522216998657"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.0021154042333364487,
            "unit": "ns",
            "range": "± 0.0031042875743923313"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.00039801808694998425,
            "unit": "ns",
            "range": "± 0.0004795068386831719"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 43260.565002441406,
            "unit": "ns",
            "range": "± 147.97839560500398"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 16639.231908162434,
            "unit": "ns",
            "range": "± 582.26612165867"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2636.494583129883,
            "unit": "ns",
            "range": "± 13.209305574027255"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 773.9094737370809,
            "unit": "ns",
            "range": "± 1.0274109325800556"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 9014.355178833008,
            "unit": "ns",
            "range": "± 482.32068962933795"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 26063.105509440105,
            "unit": "ns",
            "range": "± 80.95866385232924"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1126.850154240926,
            "unit": "ns",
            "range": "± 6.453024946359105"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 25480.237986246746,
            "unit": "ns",
            "range": "± 789.9591290728183"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 7601.005279541016,
            "unit": "ns",
            "range": "± 176.54796376210723"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 27306.87096150716,
            "unit": "ns",
            "range": "± 163.5404797323259"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 11281.621808369955,
            "unit": "ns",
            "range": "± 397.15608615571836"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 27926.62939453125,
            "unit": "ns",
            "range": "± 21.020084864407572"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb3753c984ff6e988f0caec4d191713992284554",
          "message": "perf(benchmarks): gate time regressions too; tolerances from the environment (#186) (#364)\n\n* perf(benchmarks): gate time regressions too; tolerances from the environment (#186)\n\ncompare-pr-benchmarks.py now fails (exit 3) when a benchmark is more than\nPERF_TIME_TOLERANCE slower (default 20 %) as well as when its allocations\ngrow more than PERF_ALLOC_TOLERANCE (default 50 %); both are configurable\nfrom the environment. A benchmark that starts allocating from a 0-byte base\nnow counts as an allocation regression instead of a 0 % delta. The\nperf-impact-acknowledged label still waives the failure (in the workflow).\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* perf(benchmarks): only gate time above a PERF_TIME_FLOOR_NS noise floor (default 1 ns)\n\nSub-nanosecond benchmarks (IsEmpty/IsNotEmpty, JIT-folded) sit at timer resolution, so a 0.0 -> 0.1 ns move reads as +400 % or 'from 0' and failed the gate with 0.0 % allocation change.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T16:48:16-05:00",
          "tree_id": "c2b98673eb837c57a3c4ba821e4c74b0a7399245",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/bb3753c984ff6e988f0caec4d191713992284554"
        },
        "date": 1793915695151,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1081.732421875,
            "unit": "ns",
            "range": "± 6.7753678295363375"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 11888.082885742188,
            "unit": "ns",
            "range": "± 178.50788700708625"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.00005602960785230001,
            "unit": "ns",
            "range": "± 0.00009704612752834373"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.013701856136322021,
            "unit": "ns",
            "range": "± 0.01602033990542949"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 43496.5253499349,
            "unit": "ns",
            "range": "± 233.76653993554922"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 16779.580627441406,
            "unit": "ns",
            "range": "± 240.0748123017282"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2701.6953252156577,
            "unit": "ns",
            "range": "± 8.20650940504978"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 778.263341585795,
            "unit": "ns",
            "range": "± 9.273386638668049"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 8405.77010599772,
            "unit": "ns",
            "range": "± 52.996084631539304"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 26166.07596842448,
            "unit": "ns",
            "range": "± 103.16749686081599"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1102.3132387797039,
            "unit": "ns",
            "range": "± 1.97164621088106"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 25611.734934488934,
            "unit": "ns",
            "range": "± 850.0580344228956"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 8061.738362630208,
            "unit": "ns",
            "range": "± 98.60138843397422"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 27327.276529947918,
            "unit": "ns",
            "range": "± 95.51697595911925"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 11731.369766235352,
            "unit": "ns",
            "range": "± 229.75182202769733"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 27924.793650309246,
            "unit": "ns",
            "range": "± 76.98741332294847"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e86b3e2a29c465114cf38fc7531c44228f26e8e4",
          "message": "chore(pack): stop requiring licence acceptance for the MIT package (#370)\n\nPackageRequireLicenseAcceptance=True makes Visual Studio show an\naccept-licence prompt on install. MIT does not require acceptance, so the\nprompt is only friction.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T19:33:45-05:00",
          "tree_id": "e19e5a15aed58f3935e55fba2696f9b580edc5e5",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/e86b3e2a29c465114cf38fc7531c44228f26e8e4"
        },
        "date": 1794011871521,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1261.7124449412029,
            "unit": "ns",
            "range": "± 11.182099570687695"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 14302.178939819336,
            "unit": "ns",
            "range": "± 36.93204622777824"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0037181290487448373,
            "unit": "ns",
            "range": "± 0.0037721145412664345"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.30464956164360046,
            "unit": "ns",
            "range": "± 0.0011318346243046184"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.2991253522535165,
            "unit": "ns",
            "range": "± 0.008229010199332112"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 37446.92514038086,
            "unit": "ns",
            "range": "± 171.74252858071875"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 19280.377298990887,
            "unit": "ns",
            "range": "± 66.33320761333088"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3280.6547470092773,
            "unit": "ns",
            "range": "± 46.238307713288215"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 978.9371255238851,
            "unit": "ns",
            "range": "± 2.5731898753648363"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10874.372578938803,
            "unit": "ns",
            "range": "± 30.882336161164865"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 29144.88498433431,
            "unit": "ns",
            "range": "± 44.0766706488778"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1250.3068523406982,
            "unit": "ns",
            "range": "± 25.90543127678512"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 30446.458201090496,
            "unit": "ns",
            "range": "± 243.0269175848687"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 10519.050420125326,
            "unit": "ns",
            "range": "± 46.698372733982474"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34787.27225748698,
            "unit": "ns",
            "range": "± 29.215170481171956"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 13151.635503133139,
            "unit": "ns",
            "range": "± 520.3011528395259"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 37706.07804361979,
            "unit": "ns",
            "range": "± 538.4626459042905"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2818c1889fb7f279fdf37cd8ef45fa55d4f934b1",
          "message": "build: pin the SDK major in global.json, rollForward latestFeature (#408) (#413)\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T21:30:57-05:00",
          "tree_id": "2eb5a47cc4991f1098b04fa43ee6b052dfffbef6",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/2818c1889fb7f279fdf37cd8ef45fa55d4f934b1"
        },
        "date": 1794365115810,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 592.5973839759827,
            "unit": "ns",
            "range": "± 18.70571751363878"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 8412.722750345865,
            "unit": "ns",
            "range": "± 204.13148428566672"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.0011969332893689473,
            "unit": "ns",
            "range": "± 0.002073149270457558"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.011326502387722334,
            "unit": "ns",
            "range": "± 0.019618077607585285"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.003630890200535456,
            "unit": "ns",
            "range": "± 0.0062888863040313605"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 19810.560638427734,
            "unit": "ns",
            "range": "± 245.1810191417083"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 11951.329477945963,
            "unit": "ns",
            "range": "± 33.89414311558974"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 1673.9527473449707,
            "unit": "ns",
            "range": "± 11.521172573218795"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 496.9014501571655,
            "unit": "ns",
            "range": "± 1.350020488999853"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 4809.773195902507,
            "unit": "ns",
            "range": "± 118.36760854193778"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 14547.111717224121,
            "unit": "ns",
            "range": "± 94.01446364061465"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 644.4622281392416,
            "unit": "ns",
            "range": "± 13.387165705917958"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 18243.1840616862,
            "unit": "ns",
            "range": "± 116.94548014830343"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 4761.850568135579,
            "unit": "ns",
            "range": "± 72.27579080248073"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 14945.37314860026,
            "unit": "ns",
            "range": "± 409.39345596733176"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 5977.854136149089,
            "unit": "ns",
            "range": "± 87.0684159047922"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 14300.980072021484,
            "unit": "ns",
            "range": "± 45.71367949855796"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "086f630ae4d74df22ec166b8b0c98854e4de428a",
          "message": "build: target net11.0 in the library and unit tests (#422, 3/3) (#451)\n\n* build: target net11.0 in the library and unit tests (#422, 3/3)\n\nAppends net11.0 to the library and unit-test TargetFrameworks (one line),\nadds it to the unit tests' modern xunit.runner.visualstudio 3.0.1 slot,\nmoves global.json to SDK 11.0.100, updates the framework lists in the\nREADME, CONTRIBUTING, docfx and Copilot instructions, and adds a\nchangelog fragment. No target framework is removed.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): drop the explicit ILCompiler 11.0.0 reference from Tests.Aot (#422)\n\nUnder SDK 11.0.100 (global.json in this PR) the net10.0 Tests.Aot publish\nfailed with 'The PrivateSdkAssemblies ItemGroup is required for\n_ComputeAssembliesToCompileToNative' from the explicit\nMicrosoft.DotNet.ILCompiler 11.0.0 package. Without it the SDK picks the\nTFM-matched ILCompiler 10.0.15, which already has the GHSA-p3jp-9v83-76w9 fix.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): enable ICU in Tests.Aot so the culture tests can run (#422)\n\nWithout the explicit ILCompiler 11.0.0 reference, the TFM-matched\nILCompiler 10.0.15 enforces globalization-invariant mode, and the linked\nCultureInvarianceTests (tr-TR, de-DE, zh-CN, ...) failed 19 of 114 in the\nAOT smoke job with CultureNotFoundException.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T10:29:16-05:00",
          "tree_id": "71deeed65699481fc2c00506b5e8c6ce0341e577",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/086f630ae4d74df22ec166b8b0c98854e4de428a"
        },
        "date": 1795879997028,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1167.6975138982136,
            "unit": "ns",
            "range": "± 5.760214384357538"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 13250.659805297852,
            "unit": "ns",
            "range": "± 90.39540923067935"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.1333791253467401,
            "unit": "ns",
            "range": "± 0.0271676923325132"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.3171762116253376,
            "unit": "ns",
            "range": "± 0.021783094215683682"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0031321650991837182,
            "unit": "ns",
            "range": "± 0.0034387131558743203"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.29267468055089313,
            "unit": "ns",
            "range": "± 0.02398440552077682"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 37558.02284749349,
            "unit": "ns",
            "range": "± 161.869109684249"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 18799.51138305664,
            "unit": "ns",
            "range": "± 409.4288718583384"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3371.7726694742837,
            "unit": "ns",
            "range": "± 13.66397155398205"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 978.9788373311361,
            "unit": "ns",
            "range": "± 1.8689734559015028"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 10614.383560180664,
            "unit": "ns",
            "range": "± 79.71395080008834"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 29144.168619791668,
            "unit": "ns",
            "range": "± 94.45306325274444"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1197.9613450368245,
            "unit": "ns",
            "range": "± 1.7123789153828015"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 28660.116739908855,
            "unit": "ns",
            "range": "± 212.5161767424162"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 12418.481257120768,
            "unit": "ns",
            "range": "± 120.19871377055564"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34505.54921468099,
            "unit": "ns",
            "range": "± 88.06479250747118"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 12564.904179890951,
            "unit": "ns",
            "range": "± 36.557266269990045"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 36913.681396484375,
            "unit": "ns",
            "range": "± 147.29381250019213"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00982623615de242626d4aeee3acbc84a9649582",
          "message": "Release v0.4.0 — net11.0 target and AOT/trim compatibility (#465)\n\n* release: v0.4.0\n\nBump Wolfgang.Extensions.ICollection 0.3.1 -> 0.4.0 and assemble the\nCHANGELOG from the 13 changelog/unreleased fragments. Minor bump per the\n0.x release policy (every 0.x release bumps the minor); the delta also\nadds a net11.0 target and AOT/trim compatibility. Public API unchanged\n(PublicAPI.Unshipped.txt was empty); AssemblyVersion stays pinned at\n1.0.0.0; PackageValidationBaselineVersion stays 0.3.1.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:35:09-05:00",
          "tree_id": "e520258fe3f5e67c77ee91c44dfdeaa1df3ed7e5",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/00982623615de242626d4aeee3acbc84a9649582"
        },
        "date": 1796665134079,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 708.0776875813802,
            "unit": "ns",
            "range": "± 13.287934051738281"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 9180.086385091146,
            "unit": "ns",
            "range": "± 327.17458295015825"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.00019989411036173502,
            "unit": "ns",
            "range": "± 0.00034622675528030546"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.002923306698600451,
            "unit": "ns",
            "range": "± 0.00506331572808242"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.010065517698725065,
            "unit": "ns",
            "range": "± 0.016277234599186157"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 20973.753936767578,
            "unit": "ns",
            "range": "± 4.232484540994715"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 12567.183970133463,
            "unit": "ns",
            "range": "± 45.33762596306427"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 1914.2457936604817,
            "unit": "ns",
            "range": "± 88.66665751128832"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 528.2879778544108,
            "unit": "ns",
            "range": "± 2.4069975815366624"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 5355.283612569173,
            "unit": "ns",
            "range": "± 78.79220817766489"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 15556.066711425781,
            "unit": "ns",
            "range": "± 298.12816673484787"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 687.4033438364664,
            "unit": "ns",
            "range": "± 14.577134286773672"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 20370.256093343098,
            "unit": "ns",
            "range": "± 299.24955342083877"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 6235.201517740886,
            "unit": "ns",
            "range": "± 452.3674675297699"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 15703.922658284506,
            "unit": "ns",
            "range": "± 61.30044701635532"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 7713.920761108398,
            "unit": "ns",
            "range": "± 195.62573302486098"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 16284.665059407553,
            "unit": "ns",
            "range": "± 716.8384609476116"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67898620e3fcac639e873b265398e2d465a55be3",
          "message": "chore(pack): advance PackageValidation baseline to 0.4.0 (#468)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:23:46-05:00",
          "tree_id": "adfbb2a7813f4cadc11dd1b8be8cefe768692681",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/67898620e3fcac639e873b265398e2d465a55be3"
        },
        "date": 1796700865469,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 598.5238380432129,
            "unit": "ns",
            "range": "± 7.058386199025873"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 8759.540618896484,
            "unit": "ns",
            "range": "± 55.43543441601193"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.026614897573987644,
            "unit": "ns",
            "range": "± 0.04222983691241552"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.02360682561993599,
            "unit": "ns",
            "range": "± 0.02453945589130089"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.009617832178870836,
            "unit": "ns",
            "range": "± 0.01186889698962179"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.03741168603301048,
            "unit": "ns",
            "range": "± 0.04933455214940291"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 19563.070475260418,
            "unit": "ns",
            "range": "± 137.5907613829589"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 11874.732966105143,
            "unit": "ns",
            "range": "± 166.771577552477"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 1640.8857332865398,
            "unit": "ns",
            "range": "± 3.606360815422464"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 492.6274007161458,
            "unit": "ns",
            "range": "± 1.891681906247403"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 4524.820383707683,
            "unit": "ns",
            "range": "± 11.450892532535017"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 14116.032119750977,
            "unit": "ns",
            "range": "± 172.51280177742035"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 623.6670977274576,
            "unit": "ns",
            "range": "± 4.560044982558293"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 17715.803934733074,
            "unit": "ns",
            "range": "± 181.78972266950927"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 4838.027392069499,
            "unit": "ns",
            "range": "± 67.36451054853323"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 15229.190999348959,
            "unit": "ns",
            "range": "± 122.50690101345"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 6549.870831807454,
            "unit": "ns",
            "range": "± 169.694243567595"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 15280.59380086263,
            "unit": "ns",
            "range": "± 1306.3013465284027"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb8e36e7e3e53b0226ca0e2bc87532fead7423af",
          "message": "fix: RemoveWhere removes matched items by position on IList<T> (#307) (#470)\n\nOn an IList<T>, RemoveWhere now evaluates the predicate for every item first,\nthen removes the matched indices (one O(n) compaction for List<T>, descending\nRemoveAt otherwise). Previously it called Remove(item), which removed the first\n*equal* item and was O(n^2) on List<T>. A throwing predicate now leaves the\ncollection unchanged.\n\nCloses #307\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T12:08:42-05:00",
          "tree_id": "cb7db5f632945938945406c9e46d1fb6402aa1e2",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/fb8e36e7e3e53b0226ca0e2bc87532fead7423af"
        },
        "date": 1796749972992,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1008.318154335022,
            "unit": "ns",
            "range": "± 11.575044877993484"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 11511.861745198568,
            "unit": "ns",
            "range": "± 119.44465110292217"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.000023410965998967487,
            "unit": "ns",
            "range": "± 0.00004054898256447917"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.005899941548705101,
            "unit": "ns",
            "range": "± 0.005109533898696476"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 43441.89434814453,
            "unit": "ns",
            "range": "± 109.88664853639676"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 16201.526977539062,
            "unit": "ns",
            "range": "± 271.86493492795626"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2561.621381123861,
            "unit": "ns",
            "range": "± 14.654044258087369"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 782.337236404419,
            "unit": "ns",
            "range": "± 11.685672857046562"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 8155.9677734375,
            "unit": "ns",
            "range": "± 24.773445227009795"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 2609.283982594808,
            "unit": "ns",
            "range": "± 30.938119259028795"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1116.6480592091877,
            "unit": "ns",
            "range": "± 8.719047886516961"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 25155.889912923176,
            "unit": "ns",
            "range": "± 517.181026125631"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 7803.956199645996,
            "unit": "ns",
            "range": "± 152.21159456856725"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 27311.232782999676,
            "unit": "ns",
            "range": "± 51.53087002228092"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 11523.724304199219,
            "unit": "ns",
            "range": "± 218.7238725493618"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 27835.25355021159,
            "unit": "ns",
            "range": "± 111.52163451112442"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c864928277b86d860e3a2b515c4e3089846bd813",
          "message": "perf: RemoveWhere allocates its index list only on the first match (#473)\n\nA call whose predicate matches nothing on an IList<T> now allocates nothing;\npinned by a new AllocationTests case.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T13:43:17-05:00",
          "tree_id": "b947656d3b3fc7a553e9ca2f71b4067aa1b5dacd",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/c864928277b86d860e3a2b515c4e3089846bd813"
        },
        "date": 1796755658362,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1061.2988656361897,
            "unit": "ns",
            "range": "± 2.782856356011811"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 10708.137090047201,
            "unit": "ns",
            "range": "± 248.11344661823532"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.029165662825107574,
            "unit": "ns",
            "range": "± 0.050516409849509156"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.0024760874609152475,
            "unit": "ns",
            "range": "± 0.0021223561414629986"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.007968520124753317,
            "unit": "ns",
            "range": "± 0.00846179915932493"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.0033364519476890564,
            "unit": "ns",
            "range": "± 0.0031251576939700506"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 24918.718760172527,
            "unit": "ns",
            "range": "± 230.66784451152378"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 14477.840235392252,
            "unit": "ns",
            "range": "± 765.7169437599706"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 2420.268067677816,
            "unit": "ns",
            "range": "± 6.683527472531275"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 694.6014439264933,
            "unit": "ns",
            "range": "± 4.681560898862478"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 7964.086507161458,
            "unit": "ns",
            "range": "± 83.47986892162768"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 2649.606057484945,
            "unit": "ns",
            "range": "± 12.479274208709928"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1194.7417647043865,
            "unit": "ns",
            "range": "± 13.234962755899938"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 24165.719685872395,
            "unit": "ns",
            "range": "± 298.73469809507367"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 7686.710703531901,
            "unit": "ns",
            "range": "± 49.48411778554735"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 22949.239756266277,
            "unit": "ns",
            "range": "± 39.76396714358956"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 10141.695279439291,
            "unit": "ns",
            "range": "± 216.78645542102888"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 24862.143971761066,
            "unit": "ns",
            "range": "± 497.71591587641024"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "860b87fdfadb2f2ad57ba2e7b0c764aadb4581d8",
          "message": "Release v0.4.1 — RemoveWhere removes matched items by position (#474)\n\n* Release v0.5.0 — RemoveWhere removes matched items by position\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Release v0.4.1: patch, not minor (one fix + two internal changes)\n\nv0 repos bump the minor only for breaking changes; this release has none, so it\nis 0.4.1 as `changelog.ps1 bump` derived. Also adds the [0.4.1] compare link.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T14:05:51-05:00",
          "tree_id": "fd6df345e36fc04cf6c7c65b5a964134af30d3ba",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/860b87fdfadb2f2ad57ba2e7b0c764aadb4581d8"
        },
        "date": 1796756969138,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 629.7936280568441,
            "unit": "ns",
            "range": "± 6.512738358094708"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 9372.247426350912,
            "unit": "ns",
            "range": "± 127.97003130114881"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0.00191266896824042,
            "unit": "ns",
            "range": "± 0.0033128398310527506"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.024606299897034962,
            "unit": "ns",
            "range": "± 0.020592005659096625"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.009768445665637652,
            "unit": "ns",
            "range": "± 0.009286471371946964"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.0346219576895237,
            "unit": "ns",
            "range": "± 0.0030775024313013824"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 21154.840067545574,
            "unit": "ns",
            "range": "± 1299.8047533094555"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 13403.311284383139,
            "unit": "ns",
            "range": "± 163.54484744676623"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 1880.1019668579102,
            "unit": "ns",
            "range": "± 14.405000907257783"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 527.2971874872843,
            "unit": "ns",
            "range": "± 3.871388717346879"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 5037.7143961588545,
            "unit": "ns",
            "range": "± 111.13161800581818"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 1801.254861831665,
            "unit": "ns",
            "range": "± 16.946106881141727"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 720.6661993662516,
            "unit": "ns",
            "range": "± 7.914112772666135"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 19563.23887125651,
            "unit": "ns",
            "range": "± 426.7543312996224"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 5215.212717692058,
            "unit": "ns",
            "range": "± 83.71664353643071"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 16314.665008544922,
            "unit": "ns",
            "range": "± 1241.1883857090006"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 6216.869435628255,
            "unit": "ns",
            "range": "± 7.611498027360854"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 18505.472625732422,
            "unit": "ns",
            "range": "± 3260.542026515974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aafc10b1ffe102382a8ac4e8738ededddf859fef",
          "message": "chore(pack): advance PackageValidation baseline to 0.4.1 (#475)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T14:54:23-05:00",
          "tree_id": "17aab4a44c5a31a66d718fbaf066d7ef3e175722",
          "url": "https://github.com/Chris-Wolfgang/ICollection-Extensions/commit/aafc10b1ffe102382a8ac4e8738ededddf859fef"
        },
        "date": 1796759896062,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_fast_path_List_target",
            "value": 1254.2084693908691,
            "unit": "ns",
            "range": "± 15.320032526943837"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRange_slow_path_LinkedList_target",
            "value": 14628.779505411783,
            "unit": "ns",
            "range": "± 47.236709918467824"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_empty_collection",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsEmpty_on_nonempty_collection",
            "value": 0.30628235017259914,
            "unit": "ns",
            "range": "± 0.002770084846740483"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_empty_collection",
            "value": 0.0010962076485157013,
            "unit": "ns",
            "range": "± 0.001132512890998781"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.IsNotEmpty_on_nonempty_collection",
            "value": 0.2964155624310176,
            "unit": "ns",
            "range": "± 0.047968001311759274"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_List_target",
            "value": 38463.48805745443,
            "unit": "ns",
            "range": "± 163.70359024032823"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveRange_LinkedList_target",
            "value": 20089.68674214681,
            "unit": "ns",
            "range": "± 203.37291027453583"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_all_match",
            "value": 3644.359851837158,
            "unit": "ns",
            "range": "± 5.2778253421105035"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddRangeIf_none_match",
            "value": 995.0098145802816,
            "unit": "ns",
            "range": "± 2.283811940389443"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_fast_path_HashSet_target",
            "value": 11478.733192443848,
            "unit": "ns",
            "range": "± 270.3215547133663"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.RemoveWhere_slow_path_List_target",
            "value": 3073.53488667806,
            "unit": "ns",
            "range": "± 27.184879991072055"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_List_target",
            "value": 1324.500991185506,
            "unit": "ns",
            "range": "± 14.190300492691998"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.ReplaceAll_LinkedList_target",
            "value": 31953.080159505207,
            "unit": "ns",
            "range": "± 441.62440831940415"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_fast_path_HashSet_target",
            "value": 12007.716344197592,
            "unit": "ns",
            "range": "± 127.37497746599331"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_single_slow_path_List_target",
            "value": 34592.32155354818,
            "unit": "ns",
            "range": "± 112.3446398314877"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_HashSet_target",
            "value": 15538.030405680338,
            "unit": "ns",
            "range": "± 262.54194942744067"
          },
          {
            "name": "Wolfgang.Extensions.ICollection.Benchmarks.ICollectionExtensionsBenchmarks.AddIfNotContains_many_List_target",
            "value": 38399.16970825195,
            "unit": "ns",
            "range": "± 138.02794202115143"
          }
        ]
      }
    ]
  }
}