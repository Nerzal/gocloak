window.BENCHMARK_DATA = {
  "lastUpdate": 1798635979110,
  "repoUrl": "https://github.com/Nerzal/gocloak",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89e4ab8b0cee56e037c3d96136b4ce387c834527",
          "message": "Merge pull request #128 from SVilgelm/benchmark\n\nExtend ClearCache and add benchmarks for Login",
          "timestamp": "2020-01-14T16:42:53+01:00",
          "tree_id": "75cfda08dcb2aab5256dfdca005b1f06fb58fb75",
          "url": "https://github.com/Nerzal/gocloak/commit/89e4ab8b0cee56e037c3d96136b4ce387c834527"
        },
        "date": 1579016719734,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85678248,
            "unit": "ns/op\t   50342 B/op\t     180 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 87302865,
            "unit": "ns/op\t   61936 B/op\t     183 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 86714791,
            "unit": "ns/op\t   47099 B/op\t     182 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 55681570,
            "unit": "ns/op\t   53137 B/op\t     181 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b9efb5845b3c6d9431e6650ee9dbfba5ee89fdc",
          "message": "Merge pull request #138 from tingeltangelthomas/master\n\nNew method UpdateClientProtocolMapper (Feature request #137)",
          "timestamp": "2020-01-31T18:48:03+01:00",
          "tree_id": "940d50be13e5ae16a914c9526d42a10616971794",
          "url": "https://github.com/Nerzal/gocloak/commit/3b9efb5845b3c6d9431e6650ee9dbfba5ee89fdc"
        },
        "date": 1580493254135,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71791220,
            "unit": "ns/op\t   63588 B/op\t     183 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72890306,
            "unit": "ns/op\t   56160 B/op\t     183 allocs/op",
            "extra": "18 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 70066112,
            "unit": "ns/op\t   51320 B/op\t     180 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 43616771,
            "unit": "ns/op\t   53470 B/op\t     182 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bad3584f59b883a143d0999691b9496872557ff6",
          "message": "Merge pull request #141 from Nerzal/keycloak-8.0.1\n\nUsing keycloak 8.0.1 in tests",
          "timestamp": "2020-02-09T00:07:48+01:00",
          "tree_id": "08fcdbe4abd9fc9823bc830b1fdc8c38bfd3acb1",
          "url": "https://github.com/Nerzal/gocloak/commit/bad3584f59b883a143d0999691b9496872557ff6"
        },
        "date": 1581203439344,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 97703833,
            "unit": "ns/op\t   68760 B/op\t     185 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 102664844,
            "unit": "ns/op\t   43998 B/op\t     182 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 97232808,
            "unit": "ns/op\t   74672 B/op\t     182 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 62370732,
            "unit": "ns/op\t   52516 B/op\t     184 allocs/op",
            "extra": "18 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a587a05061a2a14bd67ec1e5232160ac707c1355",
          "message": "Merge pull request #140 from agorman/get-composite-client-roles\n\nAdding GetCompositeClientRolesByRoleID method",
          "timestamp": "2020-02-08T18:28:13-06:00",
          "tree_id": "51d2f771d9dbca19e06535674712e82a991d57da",
          "url": "https://github.com/Nerzal/gocloak/commit/a587a05061a2a14bd67ec1e5232160ac707c1355"
        },
        "date": 1581208232433,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88050831,
            "unit": "ns/op\t   56115 B/op\t     182 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91259825,
            "unit": "ns/op\t   64976 B/op\t     185 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 88056838,
            "unit": "ns/op\t   50678 B/op\t     183 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56963482,
            "unit": "ns/op\t   58410 B/op\t     184 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91b2ddef620e855e54b6d52905d71aac1566d1dc",
          "message": "Merge pull request #142 from dlisin/master\n\nAdding UpdateRealm method",
          "timestamp": "2020-02-09T08:58:35-06:00",
          "tree_id": "9804554c7498eb72390663423b694a2d9cae561c",
          "url": "https://github.com/Nerzal/gocloak/commit/91b2ddef620e855e54b6d52905d71aac1566d1dc"
        },
        "date": 1581260445948,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 79392401,
            "unit": "ns/op\t   48281 B/op\t     182 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 81063390,
            "unit": "ns/op\t   64319 B/op\t     185 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79245780,
            "unit": "ns/op\t   53268 B/op\t     180 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 49443855,
            "unit": "ns/op\t   70101 B/op\t     182 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7c121e2c634ae016c703e5db3e446f91f68a664",
          "message": "Merge pull request #134 from SVilgelm/remove-travis\n\nRemove .travis.yml",
          "timestamp": "2020-02-09T09:23:35-06:00",
          "tree_id": "8cd4ff89e819763537d30ed0222f9c3678c6224e",
          "url": "https://github.com/Nerzal/gocloak/commit/a7c121e2c634ae016c703e5db3e446f91f68a664"
        },
        "date": 1581261950289,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91699270,
            "unit": "ns/op\t   56294 B/op\t     183 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90316344,
            "unit": "ns/op\t   53527 B/op\t     183 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 90095496,
            "unit": "ns/op\t   59538 B/op\t     184 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 58104722,
            "unit": "ns/op\t   54507 B/op\t     182 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2db20af7716766d0f485fa2b1f4324c86134db2",
          "message": "Merge pull request #143 from dlisin/master\n\nAdding GetDefaultGroups, AddDefaultGroup, RemoveDefaultGroup methods",
          "timestamp": "2020-02-10T14:34:01-06:00",
          "tree_id": "3a87b3ca2dc496bece9393755e062af16d9592e7",
          "url": "https://github.com/Nerzal/gocloak/commit/f2db20af7716766d0f485fa2b1f4324c86134db2"
        },
        "date": 1581366969317,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76862817,
            "unit": "ns/op\t   56277 B/op\t     183 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71876538,
            "unit": "ns/op\t   56373 B/op\t     184 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74087709,
            "unit": "ns/op\t   46450 B/op\t     183 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 49572834,
            "unit": "ns/op\t   53205 B/op\t     181 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f4c873339d2b4d45711b8d24822f1071991826a",
          "message": "Merge pull request #145 from KosToZyB/master\n\nFixed example in README.md",
          "timestamp": "2020-02-18T06:26:31-06:00",
          "tree_id": "0b259db418de056b8a0ebb9af469cd1f78100483",
          "url": "https://github.com/Nerzal/gocloak/commit/2f4c873339d2b4d45711b8d24822f1071991826a"
        },
        "date": 1582028929415,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91040582,
            "unit": "ns/op\t   64864 B/op\t     184 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 88488359,
            "unit": "ns/op\t   50697 B/op\t     184 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 100446244,
            "unit": "ns/op\t   47648 B/op\t     181 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 59484164,
            "unit": "ns/op\t   52703 B/op\t     181 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79707087a1359afe837c406057fcbdaec0e8c9b5",
          "message": "Update README.md",
          "timestamp": "2020-02-21T19:34:21+01:00",
          "tree_id": "1ad2d31424f6a10fde28ccb3f27eea6198add6e8",
          "url": "https://github.com/Nerzal/gocloak/commit/79707087a1359afe837c406057fcbdaec0e8c9b5"
        },
        "date": 1582310198804,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92484789,
            "unit": "ns/op\t   67597 B/op\t     183 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 89792129,
            "unit": "ns/op\t   62064 B/op\t     184 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 92633694,
            "unit": "ns/op\t   40870 B/op\t     181 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 53552388,
            "unit": "ns/op\t   56674 B/op\t     185 allocs/op",
            "extra": "19 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ba9bbe12e819ffecf4217ac2318c76ac3f1bddd",
          "message": "Merge pull request #148 from SVilgelm/keycloak-9.0\n\nTesting keycloak:latest",
          "timestamp": "2020-02-21T12:41:05-06:00",
          "tree_id": "7de00c2a07c2f013a80ad81774b1b0c8a0ad0ef6",
          "url": "https://github.com/Nerzal/gocloak/commit/3ba9bbe12e819ffecf4217ac2318c76ac3f1bddd"
        },
        "date": 1582311951153,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88890704,
            "unit": "ns/op\t   48763 B/op\t     204 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85609134,
            "unit": "ns/op\t   70668 B/op\t     207 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 87216441,
            "unit": "ns/op\t   74219 B/op\t     203 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51417394,
            "unit": "ns/op\t   66676 B/op\t     204 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "681aed0a300b73c261fc132437197679099fd1f7",
          "message": "Merge pull request #146 from Nerzal/error_refactoring\n\nError refactoring",
          "timestamp": "2020-02-22T16:14:11-06:00",
          "tree_id": "b369b3ec38bc34b50674c1b18153cd99d88d95c4",
          "url": "https://github.com/Nerzal/gocloak/commit/681aed0a300b73c261fc132437197679099fd1f7"
        },
        "date": 1582409782436,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80197483,
            "unit": "ns/op\t   68673 B/op\t     205 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 81307817,
            "unit": "ns/op\t   65966 B/op\t     206 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79944727,
            "unit": "ns/op\t   57192 B/op\t     203 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 49473322,
            "unit": "ns/op\t   64151 B/op\t     205 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bb5db7c033742f59702d7854c55ee18c3552adb",
          "message": "Merge pull request #150 from Nerzal/release-v5\n\nRelease v5",
          "timestamp": "2020-02-22T16:35:50-06:00",
          "tree_id": "4911fdaf47611c0a596a609fea40c272b030a0a2",
          "url": "https://github.com/Nerzal/gocloak/commit/5bb5db7c033742f59702d7854c55ee18c3552adb"
        },
        "date": 1582411080618,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84164259,
            "unit": "ns/op\t   68827 B/op\t     207 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86712339,
            "unit": "ns/op\t   65960 B/op\t     206 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 85199598,
            "unit": "ns/op\t   68652 B/op\t     205 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 54893892,
            "unit": "ns/op\t   53961 B/op\t     204 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f1d3fac7fae2f24665f649ed83c1883c0238c9b",
          "message": "Merge pull request #157 from Nerzal/fix-get-policies\n\nFix GetPolicies function",
          "timestamp": "2020-03-16T10:25:18-05:00",
          "tree_id": "dfb2a8188686cffbd02711e4884ccf932a1fc378",
          "url": "https://github.com/Nerzal/gocloak/commit/0f1d3fac7fae2f24665f649ed83c1883c0238c9b"
        },
        "date": 1584372462544,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92022613,
            "unit": "ns/op\t   60000 B/op\t     203 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 89719410,
            "unit": "ns/op\t   54428 B/op\t     204 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 92259120,
            "unit": "ns/op\t   57155 B/op\t     202 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56946941,
            "unit": "ns/op\t   58739 B/op\t     202 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07381de0fa4fb1728a8b3cd87be4c4886192e253",
          "message": "Merge pull request #162 from SVilgelm/error-description\n\nError description",
          "timestamp": "2020-04-01T09:19:52-05:00",
          "tree_id": "87bf864d48e13863e5e3545fd9b48d44a4c0b480",
          "url": "https://github.com/Nerzal/gocloak/commit/07381de0fa4fb1728a8b3cd87be4c4886192e253"
        },
        "date": 1585750960135,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 94430550,
            "unit": "ns/op\t   60008 B/op\t     203 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 92160402,
            "unit": "ns/op\t   51062 B/op\t     205 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 92471493,
            "unit": "ns/op\t   41734 B/op\t     203 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 60957962,
            "unit": "ns/op\t   55280 B/op\t     204 allocs/op",
            "extra": "19 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.walter@easy.de",
            "name": "a.walter"
          },
          "committer": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "distinct": true,
          "id": "ce76a8ca4d851b10c93eeb7567aada41f5bb4b8c",
          "message": "#160 added support for user federated identities",
          "timestamp": "2020-04-01T10:38:31-05:00",
          "tree_id": "af2dd47a2d7ac1badb0e35c1d6b2928d19c3efda",
          "url": "https://github.com/Nerzal/gocloak/commit/ce76a8ca4d851b10c93eeb7567aada41f5bb4b8c"
        },
        "date": 1585755871068,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 83219581,
            "unit": "ns/op\t   57091 B/op\t     205 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 84734943,
            "unit": "ns/op\t   65569 B/op\t     204 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79864876,
            "unit": "ns/op\t   70256 B/op\t     205 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50101016,
            "unit": "ns/op\t   55599 B/op\t     206 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cf3e2a21d4c8925802bf36d92936917382fa58a",
          "message": "Add files via upload",
          "timestamp": "2020-04-18T11:27:39+02:00",
          "tree_id": "68e9ef2ff9c27aaf4647e61f4ff9ace5776be0ef",
          "url": "https://github.com/Nerzal/gocloak/commit/2cf3e2a21d4c8925802bf36d92936917382fa58a"
        },
        "date": 1588194157570,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 79818653,
            "unit": "ns/op\t   54424 B/op\t     203 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77921692,
            "unit": "ns/op\t   66749 B/op\t     204 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 82656984,
            "unit": "ns/op\t   54183 B/op\t     202 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56324564,
            "unit": "ns/op\t   58493 B/op\t     203 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33311f5e5b1d62da4005dcc15026b17974ac7eef",
          "message": "Merge pull request #164 from FridaFino/master\n\nadd groups count",
          "timestamp": "2020-05-04T10:36:25-05:00",
          "tree_id": "660f956fbf479f951c38ff8980277da4e1d157ad",
          "url": "https://github.com/Nerzal/gocloak/commit/33311f5e5b1d62da4005dcc15026b17974ac7eef"
        },
        "date": 1588606743699,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 83575417,
            "unit": "ns/op\t   60522 B/op\t     213 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83239007,
            "unit": "ns/op\t   47010 B/op\t     211 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83699756,
            "unit": "ns/op\t   47036 B/op\t     211 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 60295833,
            "unit": "ns/op\t   54420 B/op\t     212 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee24c8acd55a4f30f8e6c8b14a0594563c24a016",
          "message": "Merge pull request #165 from SVilgelm/lint\n\nGolangCi enable comments validation",
          "timestamp": "2020-05-05T09:49:55+02:00",
          "tree_id": "d25200d8501441a7cd1fcbda1fa9bd3b361046ee",
          "url": "https://github.com/Nerzal/gocloak/commit/ee24c8acd55a4f30f8e6c8b14a0594563c24a016"
        },
        "date": 1588665152191,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77652436,
            "unit": "ns/op\t   49740 B/op\t     212 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 78198613,
            "unit": "ns/op\t   52622 B/op\t     211 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79292694,
            "unit": "ns/op\t   47509 B/op\t     209 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46831683,
            "unit": "ns/op\t   52561 B/op\t     210 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f451073fd2f5dc9504f8a68759b202866ec0e098",
          "message": "Merge pull request #167 from KosToZyB/master\n\nadd json tag string for structs *Params",
          "timestamp": "2020-05-18T06:26:12-05:00",
          "tree_id": "7630a240f65a3801c6a0ab0c6a1ec3edee099ad9",
          "url": "https://github.com/Nerzal/gocloak/commit/f451073fd2f5dc9504f8a68759b202866ec0e098"
        },
        "date": 1589801365963,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85016839,
            "unit": "ns/op\t   57550 B/op\t     211 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86546937,
            "unit": "ns/op\t   57701 B/op\t     213 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84902390,
            "unit": "ns/op\t   69155 B/op\t     213 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 48666484,
            "unit": "ns/op\t   48902 B/op\t     211 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2a58619f46d037ec4ebe8f932ce2c68fa0744d1",
          "message": "Merge pull request #169 from KosToZyB/master\n\nadd Required field to RoleDefinition",
          "timestamp": "2020-05-21T09:48:06-05:00",
          "tree_id": "9b7be083e7756d1dad9673079dfff26631253f8f",
          "url": "https://github.com/Nerzal/gocloak/commit/f2a58619f46d037ec4ebe8f932ce2c68fa0744d1"
        },
        "date": 1590072872621,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92235406,
            "unit": "ns/op\t   48573 B/op\t     213 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 89967744,
            "unit": "ns/op\t   60680 B/op\t     214 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 89044007,
            "unit": "ns/op\t   68926 B/op\t     211 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 57404391,
            "unit": "ns/op\t   54117 B/op\t     210 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e3515becd74f46d5340642ec91a994e4bc9743e3",
          "message": "Merge pull request #171 from KosToZyB/GetAvailableClientRolesByUserID\n\nadd method GetAvailableClientRolesByUserID",
          "timestamp": "2020-05-21T12:03:36-05:00",
          "tree_id": "1aa195e19441fb3d73d2c15cc0776bd597128d78",
          "url": "https://github.com/Nerzal/gocloak/commit/e3515becd74f46d5340642ec91a994e4bc9743e3"
        },
        "date": 1590081107669,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85616337,
            "unit": "ns/op\t   57574 B/op\t     211 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90520445,
            "unit": "ns/op\t   49241 B/op\t     212 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 86719058,
            "unit": "ns/op\t   71917 B/op\t     212 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51423309,
            "unit": "ns/op\t   56040 B/op\t     210 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4dc0866dc8536dc9508afdb02d2d4c4d52740f74",
          "message": "Merge pull request #172 from SVilgelm/user-credentials\n\nImplement Credential APIs",
          "timestamp": "2020-06-02T07:55:35+02:00",
          "tree_id": "d24b4bd4dd87cb3c02e0db6ac3565b5ff3010ae9",
          "url": "https://github.com/Nerzal/gocloak/commit/4dc0866dc8536dc9508afdb02d2d4c4d52740f74"
        },
        "date": 1591077534252,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 90899638,
            "unit": "ns/op\t   57668 B/op\t     212 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91300726,
            "unit": "ns/op\t   48497 B/op\t     211 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 89511283,
            "unit": "ns/op\t   54612 B/op\t     211 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50964992,
            "unit": "ns/op\t   61012 B/op\t     211 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.info",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce6672c246759fd352631a5d43e6638c901e022d",
          "message": "Merge pull request #176 from agorman/user-group-count-search\n\nAdding search parameters when counting users and groups",
          "timestamp": "2020-06-20T12:42:07-05:00",
          "tree_id": "ca39a03dea86dc49591bcc4a1a4ddfbefc9e651a",
          "url": "https://github.com/Nerzal/gocloak/commit/ce6672c246759fd352631a5d43e6638c901e022d"
        },
        "date": 1592677209450,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 86985840,
            "unit": "ns/op\t   51977 B/op\t     212 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85099214,
            "unit": "ns/op\t   54850 B/op\t     214 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 85235714,
            "unit": "ns/op\t   64106 B/op\t     215 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52724810,
            "unit": "ns/op\t   52481 B/op\t     211 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9070cf0ccf654c0866d1d924fd4a94a88546a323",
          "message": "Merge pull request #178 from viniciussousazup/feature/loginOtp\n\nFeature/login otp",
          "timestamp": "2020-06-22T07:38:48-05:00",
          "tree_id": "9363750fc76248f29a0602d402bc659c38bc375b",
          "url": "https://github.com/Nerzal/gocloak/commit/9070cf0ccf654c0866d1d924fd4a94a88546a323"
        },
        "date": 1592829848351,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 70502725,
            "unit": "ns/op\t   82782 B/op\t     211 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71421572,
            "unit": "ns/op\t   69904 B/op\t     213 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 70661424,
            "unit": "ns/op\t   64838 B/op\t     211 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 45018322,
            "unit": "ns/op\t   57500 B/op\t     210 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bdb05fcb34bf8b3e3e6340dc64e9e027e22fdcc",
          "message": "Merge pull request #180 from alexsn/context\n\nAdding context.Context support",
          "timestamp": "2020-06-22T10:36:33-05:00",
          "tree_id": "6b39e8ecd548694f5626e64bc80fb4fdb7806eda",
          "url": "https://github.com/Nerzal/gocloak/commit/5bdb05fcb34bf8b3e3e6340dc64e9e027e22fdcc"
        },
        "date": 1592840337900,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 81632787,
            "unit": "ns/op\t   52528 B/op\t     212 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 82227524,
            "unit": "ns/op\t   68613 B/op\t     215 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 81885336,
            "unit": "ns/op\t   46571 B/op\t     212 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51653694,
            "unit": "ns/op\t   58115 B/op\t     214 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb884346883ef5f07a48c198e3a213287dbf54a9",
          "message": "Merge pull request #182 from Nerzal/fix-174\n\nUsing pointers for array types",
          "timestamp": "2020-06-25T07:45:35-05:00",
          "tree_id": "9a9bebaa638728ed4a1edf5c99ae033c709c968c",
          "url": "https://github.com/Nerzal/gocloak/commit/fb884346883ef5f07a48c198e3a213287dbf54a9"
        },
        "date": 1593089261679,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88615229,
            "unit": "ns/op\t   66641 B/op\t     216 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85411129,
            "unit": "ns/op\t   58199 B/op\t     216 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 87689990,
            "unit": "ns/op\t   55119 B/op\t     213 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 59373849,
            "unit": "ns/op\t   56514 B/op\t     214 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f29422bed50c086f9a59baacb2cc6b1916fa9cc1",
          "message": "Merge pull request #183 from Nerzal/fix-173\n\nExtend UserInfo according to the specification",
          "timestamp": "2020-06-27T14:18:45-05:00",
          "tree_id": "56998bc0f1a30044191e86102c9388aad0717fa9",
          "url": "https://github.com/Nerzal/gocloak/commit/f29422bed50c086f9a59baacb2cc6b1916fa9cc1"
        },
        "date": 1593285645053,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84744363,
            "unit": "ns/op\t   57861 B/op\t     213 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 84482570,
            "unit": "ns/op\t   49560 B/op\t     214 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84285301,
            "unit": "ns/op\t   52212 B/op\t     212 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56216535,
            "unit": "ns/op\t   64153 B/op\t     214 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40a37bb5044ea7aea74a1c939e64abe5a1738b7a",
          "message": "Merge pull request #184 from Nerzal/fix-163\n\nSignedJWT",
          "timestamp": "2020-06-28T11:22:12-05:00",
          "tree_id": "6a3f4c087dcd38d77a3fce66ab1af881185c4433",
          "url": "https://github.com/Nerzal/gocloak/commit/40a37bb5044ea7aea74a1c939e64abe5a1738b7a"
        },
        "date": 1593362326569,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 70600260,
            "unit": "ns/op\t   71521 B/op\t     212 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72209856,
            "unit": "ns/op\t   63353 B/op\t     215 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 72285470,
            "unit": "ns/op\t   68566 B/op\t     215 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47833318,
            "unit": "ns/op\t   55196 B/op\t     213 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "323bb5bbbcbb7722d3c7992c9006dce9372c1227",
          "message": "Merge pull request #186 from ydstaana/Logout\n\nLogout all sessions for a user",
          "timestamp": "2020-06-30T08:44:16-05:00",
          "tree_id": "9c7b5bb18aa60f0378502ff53a38a87ac4f6ffb1",
          "url": "https://github.com/Nerzal/gocloak/commit/323bb5bbbcbb7722d3c7992c9006dce9372c1227"
        },
        "date": 1593524786056,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88559370,
            "unit": "ns/op\t   67618 B/op\t     218 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91078909,
            "unit": "ns/op\t   66844 B/op\t     218 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 86339632,
            "unit": "ns/op\t   49494 B/op\t     213 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52674999,
            "unit": "ns/op\t   56364 B/op\t     214 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "735c1c5be863c89dc416debc6e09377c88c2dd04",
          "message": "Merge pull request #188 from Nerzal/fix-187\n\nReplace *interface{} to interface{} in models",
          "timestamp": "2020-07-04T11:09:06-05:00",
          "tree_id": "98b28b4c0eb6361828e6a871b9741af95a3b1978",
          "url": "https://github.com/Nerzal/gocloak/commit/735c1c5be863c89dc416debc6e09377c88c2dd04"
        },
        "date": 1593879088728,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 100325339,
            "unit": "ns/op\t   64520 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 99477637,
            "unit": "ns/op\t   54976 B/op\t     214 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 101969968,
            "unit": "ns/op\t   47135 B/op\t     214 allocs/op",
            "extra": "10 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 67621549,
            "unit": "ns/op\t   66289 B/op\t     220 allocs/op",
            "extra": "15 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5853888e047530f39cb1923c66cee8c5fe765bee",
          "message": "Merge pull request #189 from agorman/composite-role-represenation\n\nAdding CompositesRepresentation struct",
          "timestamp": "2020-07-05T05:47:14-05:00",
          "tree_id": "9117a00ab9e2f050a934301ed215056c424e2c0c",
          "url": "https://github.com/Nerzal/gocloak/commit/5853888e047530f39cb1923c66cee8c5fe765bee"
        },
        "date": 1593946169422,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 66005772,
            "unit": "ns/op\t   62410 B/op\t     213 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 69103346,
            "unit": "ns/op\t   78764 B/op\t     216 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 66524417,
            "unit": "ns/op\t   71787 B/op\t     215 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 38590462,
            "unit": "ns/op\t   56707 B/op\t     214 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0de0212f8f48f8e1f08fa047d876ee2760100b2",
          "message": "Merge pull request #190 from Nerzal/omitempty\n\nAdd omitempty flag to all fields",
          "timestamp": "2020-07-06T11:37:04-05:00",
          "tree_id": "468f0aba6476d8dbef0c433801fec1f3460502ee",
          "url": "https://github.com/Nerzal/gocloak/commit/c0de0212f8f48f8e1f08fa047d876ee2760100b2"
        },
        "date": 1594053566185,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 72690532,
            "unit": "ns/op\t   80074 B/op\t     215 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72921485,
            "unit": "ns/op\t   57978 B/op\t     214 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 69963790,
            "unit": "ns/op\t   55565 B/op\t     215 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47641510,
            "unit": "ns/op\t   66402 B/op\t     213 allocs/op",
            "extra": "30 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1896b075de784346ffa6d7b56d737d489ba72efe",
          "message": "Merge pull request #194 from eduardev/feature/logout-single-session\n\nimplement DELETE /{realm}/sessions/{session}",
          "timestamp": "2020-07-22T21:00:24-05:00",
          "tree_id": "245b038d0099e175a5b980a8ef22ea0d774e51d1",
          "url": "https://github.com/Nerzal/gocloak/commit/1896b075de784346ffa6d7b56d737d489ba72efe"
        },
        "date": 1595469809593,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 99162464,
            "unit": "ns/op\t   58191 B/op\t     216 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 92804483,
            "unit": "ns/op\t   52508 B/op\t     215 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 98346210,
            "unit": "ns/op\t   73558 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 54681238,
            "unit": "ns/op\t   61620 B/op\t     216 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1561f183aae1210975ba917e4f6afd1f698d8edb",
          "message": "Merge pull request #195 from VoIdemar/feature/fields-for-x509-certs\n\nAdd fields for X5C/X509 public key certificates",
          "timestamp": "2020-07-24T12:35:04-05:00",
          "tree_id": "08509173a3dcb8cac6b6034d8311c41d64e4d397",
          "url": "https://github.com/Nerzal/gocloak/commit/1561f183aae1210975ba917e4f6afd1f698d8edb"
        },
        "date": 1595612253842,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85192774,
            "unit": "ns/op\t   64422 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83116112,
            "unit": "ns/op\t   63920 B/op\t     217 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 80676597,
            "unit": "ns/op\t   58066 B/op\t     215 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51441863,
            "unit": "ns/op\t   46463 B/op\t     211 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9248a1d541dad9e1af77ebb5984559b4ff544290",
          "message": "Merge pull request #196 from Nerzal/upgrade_jwt\n\nsupport audience array & strings",
          "timestamp": "2020-07-28T17:44:09+02:00",
          "tree_id": "584f945e45ef423db6529fe11841c99a5a2f2d71",
          "url": "https://github.com/Nerzal/gocloak/commit/9248a1d541dad9e1af77ebb5984559b4ff544290"
        },
        "date": 1595951172463,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 86699915,
            "unit": "ns/op\t   51931 B/op\t     214 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85545788,
            "unit": "ns/op\t   74991 B/op\t     214 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84884655,
            "unit": "ns/op\t   49587 B/op\t     214 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 53424326,
            "unit": "ns/op\t   73369 B/op\t     216 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6839a9297e492368255d4c9dac7a32ac284b013a",
          "message": "Update README.md",
          "timestamp": "2020-07-28T17:45:36+02:00",
          "tree_id": "ee7da9ff32b44a0829f4a71cb91dff793f33023a",
          "url": "https://github.com/Nerzal/gocloak/commit/6839a9297e492368255d4c9dac7a32ac284b013a"
        },
        "date": 1595951271219,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 67715696,
            "unit": "ns/op\t   44067 B/op\t     214 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 68533328,
            "unit": "ns/op\t   60265 B/op\t     215 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 69862522,
            "unit": "ns/op\t   55419 B/op\t     213 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 39466509,
            "unit": "ns/op\t   57837 B/op\t     212 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51ced33ef0a2b77c8f53ea833cdd5c70ad907f30",
          "message": "Update README.md",
          "timestamp": "2020-07-28T17:46:10+02:00",
          "tree_id": "9391d3c52bb5415a6b949180aac5a7a8bf7eabf0",
          "url": "https://github.com/Nerzal/gocloak/commit/51ced33ef0a2b77c8f53ea833cdd5c70ad907f30"
        },
        "date": 1595951356185,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88420458,
            "unit": "ns/op\t   54987 B/op\t     214 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90153160,
            "unit": "ns/op\t   61535 B/op\t     219 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 90011447,
            "unit": "ns/op\t   60891 B/op\t     214 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 53058810,
            "unit": "ns/op\t   58208 B/op\t     215 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "3654444a6d6c4bd339eb3f66341545de9c049431",
          "message": "update import paths to v7",
          "timestamp": "2020-07-28T17:49:49+02:00",
          "tree_id": "2c1313a106bf29d18ae12128b48e86ebf162857a",
          "url": "https://github.com/Nerzal/gocloak/commit/3654444a6d6c4bd339eb3f66341545de9c049431"
        },
        "date": 1595996581605,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 83889631,
            "unit": "ns/op\t   60869 B/op\t     215 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83816796,
            "unit": "ns/op\t   75324 B/op\t     218 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84790371,
            "unit": "ns/op\t   61103 B/op\t     217 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52728481,
            "unit": "ns/op\t   56456 B/op\t     213 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70f32cc8289581a8157d6c6d0e4c7ba81b453eef",
          "message": "Merge pull request #197 from agorman/available-client-roles-by-group\n\nAdding GetAvailableClientRolesByGroupID method",
          "timestamp": "2020-08-09T12:45:49-05:00",
          "tree_id": "e1139f1c3120f9f57727cefe09e531f77965d6e9",
          "url": "https://github.com/Nerzal/gocloak/commit/70f32cc8289581a8157d6c6d0e4c7ba81b453eef"
        },
        "date": 1596995293368,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 87265736,
            "unit": "ns/op\t   58255 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86276760,
            "unit": "ns/op\t   64532 B/op\t     218 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84804949,
            "unit": "ns/op\t   66753 B/op\t     217 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50567425,
            "unit": "ns/op\t   56317 B/op\t     213 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0d0d0692d339e2128cd6ad4decda698987a24b1",
          "message": "Merge pull request #199 from agorman/add-group-params-get-user-groups\n\nAdding GetGroupParams to GetUserGroups method",
          "timestamp": "2020-08-09T12:46:20-05:00",
          "tree_id": "3819abfcca029a830bbb501eb376a0d4db6447d7",
          "url": "https://github.com/Nerzal/gocloak/commit/a0d0d0692d339e2128cd6ad4decda698987a24b1"
        },
        "date": 1596995321224,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 81113124,
            "unit": "ns/op\t   55182 B/op\t     215 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 81198570,
            "unit": "ns/op\t   72879 B/op\t     217 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 80454970,
            "unit": "ns/op\t   65848 B/op\t     214 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52830801,
            "unit": "ns/op\t   48787 B/op\t     213 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34d9e0244f6bcd14cc3b4d26b684ac44342f2d8e",
          "message": "Merge pull request #198 from life1347/return-original-error-message\n\nLet checkForError return original error message",
          "timestamp": "2020-08-09T12:47:04-05:00",
          "tree_id": "3d1c1384e7cb0df11d2193a09746c90a894a3510",
          "url": "https://github.com/Nerzal/gocloak/commit/34d9e0244f6bcd14cc3b4d26b684ac44342f2d8e"
        },
        "date": 1596995362668,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73564681,
            "unit": "ns/op\t   62878 B/op\t     215 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72445126,
            "unit": "ns/op\t   55541 B/op\t     214 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 72669394,
            "unit": "ns/op\t   50442 B/op\t     212 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 45430297,
            "unit": "ns/op\t   64437 B/op\t     213 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "136f02c1ede1caa8e69d2772bd2ac220b5a0e2a7",
          "message": "Merge pull request #192 from Nerzal/alternative_urls\n\nAdd functional options",
          "timestamp": "2020-08-09T12:48:19-05:00",
          "tree_id": "2c8841013e2b0bbdc7e3903caa351ff10a42a25d",
          "url": "https://github.com/Nerzal/gocloak/commit/136f02c1ede1caa8e69d2772bd2ac220b5a0e2a7"
        },
        "date": 1596995405709,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 62481675,
            "unit": "ns/op\t   53745 B/op\t     214 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 62151241,
            "unit": "ns/op\t   59666 B/op\t     213 allocs/op",
            "extra": "19 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 61843728,
            "unit": "ns/op\t   59551 B/op\t     210 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 35627065,
            "unit": "ns/op\t   50967 B/op\t     211 allocs/op",
            "extra": "33 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c13d06c0f3acd8b99b817ca8cc06dc5568bcd90",
          "message": "Merge pull request #202 from Nerzal/update-readme\n\nAdd installation section",
          "timestamp": "2020-08-12T09:46:05-05:00",
          "tree_id": "f2f4b7a80c16dbc8dd2e32e944d296002e3f543c",
          "url": "https://github.com/Nerzal/gocloak/commit/7c13d06c0f3acd8b99b817ca8cc06dc5568bcd90"
        },
        "date": 1597249828677,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85675803,
            "unit": "ns/op\t   67510 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 81555593,
            "unit": "ns/op\t   50226 B/op\t     215 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 81110882,
            "unit": "ns/op\t   63258 B/op\t     215 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50449638,
            "unit": "ns/op\t   62501 B/op\t     214 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e78566240578d8ed250f90c96a6ee45dd6d3211a",
          "message": "Merge pull request #206 from agorman/fix-get-gealm-roles-by-group-id\n\nAdding missing SetResult to GetRealmRolesByGroupID method",
          "timestamp": "2020-08-18T16:13:18-05:00",
          "tree_id": "0b74421e60f78227609bd6b999ca2dac05a3f53d",
          "url": "https://github.com/Nerzal/gocloak/commit/e78566240578d8ed250f90c96a6ee45dd6d3211a"
        },
        "date": 1597785342054,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84729397,
            "unit": "ns/op\t   44597 B/op\t     211 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90752195,
            "unit": "ns/op\t   76672 B/op\t     217 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 91440588,
            "unit": "ns/op\t   60686 B/op\t     215 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52148684,
            "unit": "ns/op\t   57887 B/op\t     212 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "844a1d56d64fd05782b1d1fc6cdc35e071b33541",
          "message": "Merge pull request #207 from agorman/realm-role-methods\n\nAdding multiple methods for dealing with realm roles",
          "timestamp": "2020-08-18T16:29:31-05:00",
          "tree_id": "1104b95c26ff27ca2d2df5fff418f645d6937cb8",
          "url": "https://github.com/Nerzal/gocloak/commit/844a1d56d64fd05782b1d1fc6cdc35e071b33541"
        },
        "date": 1597786303887,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91327226,
            "unit": "ns/op\t   58234 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91630311,
            "unit": "ns/op\t   58375 B/op\t     217 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 97236915,
            "unit": "ns/op\t   70515 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56620881,
            "unit": "ns/op\t   58155 B/op\t     214 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a6fb6749cc6a6d2d52ffb8780c955d0689896b4",
          "message": "Merge pull request #209 from madest92/scope-mappings\n\nScope mappings",
          "timestamp": "2020-08-21T11:55:02-05:00",
          "tree_id": "61331aafc74862058e2e0e711555d7a10f16f6c6",
          "url": "https://github.com/Nerzal/gocloak/commit/1a6fb6749cc6a6d2d52ffb8780c955d0689896b4"
        },
        "date": 1598029039481,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92883134,
            "unit": "ns/op\t   63830 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85513650,
            "unit": "ns/op\t   79083 B/op\t     223 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83223051,
            "unit": "ns/op\t   63856 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 58747091,
            "unit": "ns/op\t   66763 B/op\t     218 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "862bcfb7e12940b1db32707658d5d58c6e34d757",
          "message": "Merge pull request #205 from goolanger/master\n\nAdd groups to user model",
          "timestamp": "2020-08-21T12:04:41-05:00",
          "tree_id": "b4e8a0ddb4538ff20192d3d03245a0599eca6093",
          "url": "https://github.com/Nerzal/gocloak/commit/862bcfb7e12940b1db32707658d5d58c6e34d757"
        },
        "date": 1598035353123,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 67528573,
            "unit": "ns/op\t   54873 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 70919855,
            "unit": "ns/op\t   64406 B/op\t     220 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 68157927,
            "unit": "ns/op\t   54523 B/op\t     218 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41785676,
            "unit": "ns/op\t   58546 B/op\t     218 allocs/op",
            "extra": "31 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cbc389eb3c8037c7a7b993a0fbaea8eebb6bf6d",
          "message": "Merge pull request #211 from toddkazakov/master\n\nAdd support for enabled and exact query params in list users query",
          "timestamp": "2020-08-25T12:21:17-05:00",
          "tree_id": "6608ee07af7c6a99a70f07bcacd6b1d3caad3099",
          "url": "https://github.com/Nerzal/gocloak/commit/4cbc389eb3c8037c7a7b993a0fbaea8eebb6bf6d"
        },
        "date": 1598376219471,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88774686,
            "unit": "ns/op\t   68991 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 87413523,
            "unit": "ns/op\t   84793 B/op\t     224 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 87811764,
            "unit": "ns/op\t   48139 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 60874134,
            "unit": "ns/op\t   64386 B/op\t     219 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f024b90dfeb18b1a22d2cbb3a48106c343cd2a5",
          "message": "Merge pull request #210 from Nerzal/update/modules\n\nupgrade to go 1.15 and update some dependencies",
          "timestamp": "2020-08-25T12:21:53-05:00",
          "tree_id": "3fb0b4557e5de09ccafea0b6f50704025e0170a7",
          "url": "https://github.com/Nerzal/gocloak/commit/1f024b90dfeb18b1a22d2cbb3a48106c343cd2a5"
        },
        "date": 1598376239155,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 64279526,
            "unit": "ns/op\t   63390 B/op\t     217 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 63109872,
            "unit": "ns/op\t   65477 B/op\t     217 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 63863832,
            "unit": "ns/op\t   57286 B/op\t     217 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44424948,
            "unit": "ns/op\t   47670 B/op\t     217 allocs/op",
            "extra": "32 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sergey@vilgelm.com",
            "name": "Sergey Vilgelm",
            "username": "SVilgelm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccaf08026370c16a107e01df201486534c4c5720",
          "message": "Write go.list file for nancy (#218)",
          "timestamp": "2020-09-08T08:05:06-05:00",
          "tree_id": "2f940b7f3bc127aec367383d1671f62e50636972",
          "url": "https://github.com/Nerzal/gocloak/commit/ccaf08026370c16a107e01df201486534c4c5720"
        },
        "date": 1599570436618,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80078527,
            "unit": "ns/op\t   63195 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 78423425,
            "unit": "ns/op\t   68610 B/op\t     217 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 80162711,
            "unit": "ns/op\t   83449 B/op\t     220 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46477398,
            "unit": "ns/op\t   64129 B/op\t     220 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "todd.kazakov@gmail.com",
            "name": "Todd Kazakov",
            "username": "toddkazakov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daf5d72801c591472fa818d9e99b4ba86e311928",
          "message": "Serialize enabled and exact query params as strings (#220)",
          "timestamp": "2020-09-09T10:30:04-05:00",
          "tree_id": "5861274a85b87f78858b135dd05808ad9fb92285",
          "url": "https://github.com/Nerzal/gocloak/commit/daf5d72801c591472fa818d9e99b4ba86e311928"
        },
        "date": 1599665555879,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 81834088,
            "unit": "ns/op\t   60366 B/op\t     217 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 84653804,
            "unit": "ns/op\t   62094 B/op\t     219 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 80838637,
            "unit": "ns/op\t   58374 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 55811400,
            "unit": "ns/op\t   56817 B/op\t     220 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38400d49944a23a7a4dc11e42266fc52096f76fa",
          "message": "Merge pull request #225 from sachinjohar2/sachin/PermissionEntities\n\nAPIs to fetch resource and scopes associated with permission",
          "timestamp": "2020-11-07T18:29:43+01:00",
          "tree_id": "100ec4ac9acb77ff55b5b8932f5d2cf5f782bcb3",
          "url": "https://github.com/Nerzal/gocloak/commit/38400d49944a23a7a4dc11e42266fc52096f76fa"
        },
        "date": 1604770319140,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85754626,
            "unit": "ns/op\t   47404 B/op\t     217 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 95508583,
            "unit": "ns/op\t   59157 B/op\t     218 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83871794,
            "unit": "ns/op\t   63267 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 60539164,
            "unit": "ns/op\t   53983 B/op\t     217 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb2ff7d1627794b3860d2f01944ee3a7b649042d",
          "message": "Merge pull request #231 from sachinjohar2/sachin/RoleById\n\nAdded api to fetch role using role ID",
          "timestamp": "2020-11-24T14:38:35+01:00",
          "tree_id": "6a76c024239633a6b67c1b6cb2f81f8adcf0b353",
          "url": "https://github.com/Nerzal/gocloak/commit/eb2ff7d1627794b3860d2f01944ee3a7b649042d"
        },
        "date": 1606225258747,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 78726327,
            "unit": "ns/op\t   51653 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 79803296,
            "unit": "ns/op\t   57257 B/op\t     218 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 77741298,
            "unit": "ns/op\t   57685 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47150547,
            "unit": "ns/op\t   48924 B/op\t     216 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce3567f439e6eb128ad61693b92f998b02ab0633",
          "message": "Merge pull request #230 from timdrysdale/clientpat\n\nAdd client methods for Get, Update resource",
          "timestamp": "2020-11-26T11:41:34+01:00",
          "tree_id": "ac0edfc0ab367054ffc3aa0bfb6fbbc2306cd609",
          "url": "https://github.com/Nerzal/gocloak/commit/ce3567f439e6eb128ad61693b92f998b02ab0633"
        },
        "date": 1606387423323,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84753534,
            "unit": "ns/op\t   61406 B/op\t     219 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 84499617,
            "unit": "ns/op\t   55154 B/op\t     220 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 82312248,
            "unit": "ns/op\t   65954 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51249074,
            "unit": "ns/op\t   51157 B/op\t     218 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ce82f58b38c36ca0f8704c8f6384a975b1fd6f6",
          "message": "Merge pull request #240 from timdrysdale/master\n\nUpdate interface methods in README.md",
          "timestamp": "2020-12-09T12:42:25+01:00",
          "tree_id": "2abbc1b25e3199a511857a392a596ed43da5b23b",
          "url": "https://github.com/Nerzal/gocloak/commit/4ce82f58b38c36ca0f8704c8f6384a975b1fd6f6"
        },
        "date": 1607514278758,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85245864,
            "unit": "ns/op\t   46860 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 85268903,
            "unit": "ns/op\t   61333 B/op\t     221 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 80008234,
            "unit": "ns/op\t   49861 B/op\t     217 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 55711014,
            "unit": "ns/op\t   63735 B/op\t     216 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c466757115d4eb939647e5259688074850f45f76",
          "message": "Merge pull request #239 from jpughcs/master\n\nAdd MatchingURI to GetResourceParams model",
          "timestamp": "2020-12-09T20:48:58+01:00",
          "tree_id": "5647fc218136b8008badd62e070f11f8dc574db8",
          "url": "https://github.com/Nerzal/gocloak/commit/c466757115d4eb939647e5259688074850f45f76"
        },
        "date": 1607543497561,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73728175,
            "unit": "ns/op\t   60340 B/op\t     217 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 70529372,
            "unit": "ns/op\t   63980 B/op\t     217 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 69828839,
            "unit": "ns/op\t   54392 B/op\t     217 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 38933662,
            "unit": "ns/op\t   71879 B/op\t     218 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "timothy.d.drysdale@gmail.com",
            "name": "Tim Drysdale",
            "username": "timdrysdale"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6874eb3a7accf3bb8553ce32816fffbe2cb8f26f",
          "message": "Add missing interface methods to README.md (#241)\n\nThis is a continuation of issue #223 to add missing methods to\r\ninterface in README.md and remove one stale method, now that\r\ngithub.com/timdrysdale/ifcmp updated to report these.\r\n\r\n[Issue: 223]",
          "timestamp": "2020-12-09T15:03:07-06:00",
          "tree_id": "b6d386e76b76668767bd3e58cdf0892bf5c1aacf",
          "url": "https://github.com/Nerzal/gocloak/commit/6874eb3a7accf3bb8553ce32816fffbe2cb8f26f"
        },
        "date": 1607547916086,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91530936,
            "unit": "ns/op\t   72488 B/op\t     222 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 92491522,
            "unit": "ns/op\t   59802 B/op\t     218 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 88291366,
            "unit": "ns/op\t   55084 B/op\t     218 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 54861618,
            "unit": "ns/op\t   59672 B/op\t     218 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0bd22a70abd689ac2c36e3815dca45c880fc9ec9",
          "message": "Merge pull request #259 from 2785/fix-tests\n\nWIP: Fix client token related test failure",
          "timestamp": "2021-03-22T13:18:51+01:00",
          "tree_id": "084e02d4718c4ba90506b4ec0998e06014a6e46d",
          "url": "https://github.com/Nerzal/gocloak/commit/0bd22a70abd689ac2c36e3815dca45c880fc9ec9"
        },
        "date": 1616415682191,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 87510306,
            "unit": "ns/op\t   74230 B/op\t     218 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 88642658,
            "unit": "ns/op\t   75974 B/op\t     219 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 87175221,
            "unit": "ns/op\t   60174 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 58754202,
            "unit": "ns/op\t   51932 B/op\t     218 allocs/op",
            "extra": "19 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "0bdb1134b12213545f53c414192afd2b85f703d0",
          "message": "fix github action syntax error",
          "timestamp": "2021-09-02T14:07:05+02:00",
          "tree_id": "cda50f96a6642234894f7021bd567a4431be1427",
          "url": "https://github.com/Nerzal/gocloak/commit/0bdb1134b12213545f53c414192afd2b85f703d0"
        },
        "date": 1630584570168,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71286667,
            "unit": "ns/op\t   72449 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71802680,
            "unit": "ns/op\t   62883 B/op\t     217 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71674145,
            "unit": "ns/op\t   59808 B/op\t     217 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44761084,
            "unit": "ns/op\t   65663 B/op\t     217 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "92d46f98a6162c85a43c4ef79e6282ec08f9e85d",
          "message": "v9 update fixes",
          "timestamp": "2021-09-02T14:29:04+02:00",
          "tree_id": "68b9108fe2df7f7d94e90f0f5d1d42e76238f3b1",
          "url": "https://github.com/Nerzal/gocloak/commit/92d46f98a6162c85a43c4ef79e6282ec08f9e85d"
        },
        "date": 1630585901837,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88125512,
            "unit": "ns/op\t   64777 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86922784,
            "unit": "ns/op\t   61228 B/op\t     217 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 85975586,
            "unit": "ns/op\t   67707 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47254681,
            "unit": "ns/op\t   56970 B/op\t     216 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55a9df0b418207ed0a166820ff41fa0fb8282d5e",
          "message": "Merge pull request #303 from mpawlowski/main\n\nadd Users to ResourcePolicyRepresentation",
          "timestamp": "2021-09-03T10:24:16+02:00",
          "tree_id": "d2ce12ad510de5168b838ed1fea678587224f860",
          "url": "https://github.com/Nerzal/gocloak/commit/55a9df0b418207ed0a166820ff41fa0fb8282d5e"
        },
        "date": 1630657600826,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71716813,
            "unit": "ns/op\t   61337 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73035706,
            "unit": "ns/op\t   60789 B/op\t     218 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 72880815,
            "unit": "ns/op\t   63017 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41935828,
            "unit": "ns/op\t   56186 B/op\t     216 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "028d38203f4a3b0e69848da4f148fd8afc236525",
          "message": "Merge pull request #305 from moritz-muecke/wrong-function-signature-token-exchange\n\nFix wrong function signature",
          "timestamp": "2021-09-14T10:27:30+02:00",
          "tree_id": "53aba0130b4d2f47f7c0df45440b3fb76929b231",
          "url": "https://github.com/Nerzal/gocloak/commit/028d38203f4a3b0e69848da4f148fd8afc236525"
        },
        "date": 1631608210480,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73618318,
            "unit": "ns/op\t   65050 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 82876739,
            "unit": "ns/op\t   76887 B/op\t     219 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71096240,
            "unit": "ns/op\t   48632 B/op\t     217 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47089474,
            "unit": "ns/op\t   54029 B/op\t     215 allocs/op",
            "extra": "30 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "5bf3c296a0bc016a70800182bed927a20287949c",
          "message": "prepare readme for new tag",
          "timestamp": "2021-09-14T11:27:41+02:00",
          "tree_id": "274a029d9fa4cdbe2d3bb7c333fd95d84a489377",
          "url": "https://github.com/Nerzal/gocloak/commit/5bf3c296a0bc016a70800182bed927a20287949c"
        },
        "date": 1631611816717,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91933137,
            "unit": "ns/op\t   57619 B/op\t     217 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91294113,
            "unit": "ns/op\t   78503 B/op\t     219 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 89897963,
            "unit": "ns/op\t   64172 B/op\t     219 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 58626461,
            "unit": "ns/op\t   64616 B/op\t     219 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be5eb89ecb833e341414209403f7e7dffc5b61f7",
          "message": "Merge pull request #310 from Omnia-Wahid/main\n\ntype are added to the path of update policy and update permission fix #308",
          "timestamp": "2021-10-07T13:37:32+02:00",
          "tree_id": "1fbcdc32a967be514052cb6948228d48a487edbd",
          "url": "https://github.com/Nerzal/gocloak/commit/be5eb89ecb833e341414209403f7e7dffc5b61f7"
        },
        "date": 1633606833631,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88279456,
            "unit": "ns/op\t   52704 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90349972,
            "unit": "ns/op\t   66934 B/op\t     221 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 89268310,
            "unit": "ns/op\t   42735 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52468756,
            "unit": "ns/op\t   63360 B/op\t     217 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "07319b20140613c7b53da30bcf4d06a5e6971474",
          "message": "fix codebeat badge",
          "timestamp": "2021-10-13T13:34:42+02:00",
          "tree_id": "d59e47c4580b808c28e635122b9ff3467285f80d",
          "url": "https://github.com/Nerzal/gocloak/commit/07319b20140613c7b53da30bcf4d06a5e6971474"
        },
        "date": 1634125038767,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 72078887,
            "unit": "ns/op\t   63806 B/op\t     216 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73391095,
            "unit": "ns/op\t   51326 B/op\t     218 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71811007,
            "unit": "ns/op\t   63488 B/op\t     217 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42242212,
            "unit": "ns/op\t   60547 B/op\t     217 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42526f4576b0abe7fefe44420bfc70d4dd0e55ff",
          "message": "Create codeql-analysis.yml",
          "timestamp": "2021-10-13T13:36:06+02:00",
          "tree_id": "73b627fcf44615548aba4c21fd5534a192025e8e",
          "url": "https://github.com/Nerzal/gocloak/commit/42526f4576b0abe7fefe44420bfc70d4dd0e55ff"
        },
        "date": 1634125123830,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80901275,
            "unit": "ns/op\t   63634 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71548663,
            "unit": "ns/op\t   58593 B/op\t     218 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 77056284,
            "unit": "ns/op\t   60416 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51975812,
            "unit": "ns/op\t   43484 B/op\t     219 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1735136de139ba898279ce74771381c161e73983",
          "message": "Merge pull request #314 from yue-wen/main\n\nAdd query parameter search to model GetClientsParams",
          "timestamp": "2021-10-28T14:49:52+02:00",
          "tree_id": "7b959b9a2f2ee269c7af306051307c87843145be",
          "url": "https://github.com/Nerzal/gocloak/commit/1735136de139ba898279ce74771381c161e73983"
        },
        "date": 1635425541090,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 75409311,
            "unit": "ns/op\t   63494 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72036706,
            "unit": "ns/op\t   60201 B/op\t     218 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75531300,
            "unit": "ns/op\t   52242 B/op\t     218 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 48347439,
            "unit": "ns/op\t   66037 B/op\t     218 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b135fbbe50569720821bcb1e1cc48df27297daa2",
          "message": "Merge pull request #313 from vennekilde/main\n\nAdded ExactName param to GetResourceParams",
          "timestamp": "2021-10-28T14:50:13+02:00",
          "tree_id": "339ee0783e44f1ebadd8a4fdbcd3b27091657b3c",
          "url": "https://github.com/Nerzal/gocloak/commit/b135fbbe50569720821bcb1e1cc48df27297daa2"
        },
        "date": 1635425589642,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 87357349,
            "unit": "ns/op\t   73580 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86884421,
            "unit": "ns/op\t   57550 B/op\t     218 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 88032798,
            "unit": "ns/op\t   55009 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 58060379,
            "unit": "ns/op\t   57929 B/op\t     219 allocs/op",
            "extra": "19 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9226d49bdefa96af08f400558525a2c6d4518346",
          "message": "Merge pull request #311 from bastianccm/add-default-role\n\nadd defaultRole to RealmRepresentation",
          "timestamp": "2021-10-28T14:51:20+02:00",
          "tree_id": "7cb8d395b86043c3388aa044c80d4df3601b75ea",
          "url": "https://github.com/Nerzal/gocloak/commit/9226d49bdefa96af08f400558525a2c6d4518346"
        },
        "date": 1635425628817,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77061388,
            "unit": "ns/op\t   81720 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 74217088,
            "unit": "ns/op\t   92733 B/op\t     219 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75323486,
            "unit": "ns/op\t   66492 B/op\t     219 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46006097,
            "unit": "ns/op\t   56578 B/op\t     217 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05ae2abca43317b3da8f7d58e7bfba496222cb95",
          "message": "Merge pull request #312 from teemuteemu/client-registration-api\n\nAdd support for client registration API",
          "timestamp": "2021-10-28T14:51:03+02:00",
          "tree_id": "73b8fb387947436bac35b221eabfeec0615b5437",
          "url": "https://github.com/Nerzal/gocloak/commit/05ae2abca43317b3da8f7d58e7bfba496222cb95"
        },
        "date": 1635425658848,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 94955886,
            "unit": "ns/op\t   64344 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 93544310,
            "unit": "ns/op\t   55740 B/op\t     221 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 93543219,
            "unit": "ns/op\t   57774 B/op\t     219 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 57707749,
            "unit": "ns/op\t   65862 B/op\t     219 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "7401dd274b458fcec552189ca701cc60a2e889db",
          "message": "update changelog",
          "timestamp": "2021-10-28T14:54:04+02:00",
          "tree_id": "7750c285c34b1e920e78c48da0b096b774c45f36",
          "url": "https://github.com/Nerzal/gocloak/commit/7401dd274b458fcec552189ca701cc60a2e889db"
        },
        "date": 1635425808214,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 82767796,
            "unit": "ns/op\t   79121 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 82169091,
            "unit": "ns/op\t   81826 B/op\t     219 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83124071,
            "unit": "ns/op\t   59457 B/op\t     220 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 43802851,
            "unit": "ns/op\t   59509 B/op\t     214 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f624d6513eff0d193aba7bbeb75fa157c42ab2a",
          "message": "Merge pull request #318 from bastianccm/auth-flows-and-executions\n\nAuth flows and executions",
          "timestamp": "2021-11-17T12:29:50+01:00",
          "tree_id": "f3c0ac615885c13f452911691d026b6ee9d3b772",
          "url": "https://github.com/Nerzal/gocloak/commit/4f624d6513eff0d193aba7bbeb75fa157c42ab2a"
        },
        "date": 1637148771684,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73671797,
            "unit": "ns/op\t   64601 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73813406,
            "unit": "ns/op\t   60770 B/op\t     216 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 73200118,
            "unit": "ns/op\t   74588 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 45611964,
            "unit": "ns/op\t   49189 B/op\t     216 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4e6ca852cdfa34e61fa8435dbddc43cdfb2e3f2",
          "message": "Merge pull request #320 from bastianccm/passwordpolicy\n\nadd password policies to server info",
          "timestamp": "2021-11-17T12:30:35+01:00",
          "tree_id": "7a35d1bd8fdb65804bfc40b38438d679219a71f5",
          "url": "https://github.com/Nerzal/gocloak/commit/a4e6ca852cdfa34e61fa8435dbddc43cdfb2e3f2"
        },
        "date": 1637148800853,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 86743561,
            "unit": "ns/op\t   55781 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 74207733,
            "unit": "ns/op\t   70343 B/op\t     218 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83900901,
            "unit": "ns/op\t   90496 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52290228,
            "unit": "ns/op\t   69204 B/op\t     218 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1f44489760d364959abaa896104e19efe4ffab4",
          "message": "Merge pull request #319 from bastianccm/utils\n\ndefaults for P* utils",
          "timestamp": "2021-11-17T12:31:08+01:00",
          "tree_id": "c78e84383b7cf35d404a3564b7dc65809d6b7b51",
          "url": "https://github.com/Nerzal/gocloak/commit/e1f44489760d364959abaa896104e19efe4ffab4"
        },
        "date": 1637148856617,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84280726,
            "unit": "ns/op\t   62817 B/op\t     218 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 82151043,
            "unit": "ns/op\t   72948 B/op\t     221 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79733205,
            "unit": "ns/op\t   59070 B/op\t     219 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 54251566,
            "unit": "ns/op\t   54230 B/op\t     218 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "2e4a11e5ea4e6231e7cd01eb48df32e880082d7d",
          "message": "fix test",
          "timestamp": "2021-11-19T15:49:11+01:00",
          "tree_id": "86a171c0c9288d411db0aeb48ef6cbb7b4f4f351",
          "url": "https://github.com/Nerzal/gocloak/commit/2e4a11e5ea4e6231e7cd01eb48df32e880082d7d"
        },
        "date": 1637333497412,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 70121234,
            "unit": "ns/op\t   52595 B/op\t     218 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 70521935,
            "unit": "ns/op\t   51389 B/op\t     218 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71402283,
            "unit": "ns/op\t   61850 B/op\t     219 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42775098,
            "unit": "ns/op\t   62385 B/op\t     217 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44f36fb244a4e6d8cf5996d6f7b72dbc1e5c62e9",
          "message": "Merge pull request #322 from latipovsharif/patch-1\n\nUpdate README.md",
          "timestamp": "2021-11-19T16:10:40+01:00",
          "tree_id": "8a81a9365850b7c733e94a46465cf46381fa220c",
          "url": "https://github.com/Nerzal/gocloak/commit/44f36fb244a4e6d8cf5996d6f7b72dbc1e5c62e9"
        },
        "date": 1637334807982,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 103189547,
            "unit": "ns/op\t   59216 B/op\t     220 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 102121590,
            "unit": "ns/op\t   63318 B/op\t     222 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 99421664,
            "unit": "ns/op\t   56188 B/op\t     220 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 66241736,
            "unit": "ns/op\t   69928 B/op\t     221 allocs/op",
            "extra": "19 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd6b55b25888e7b9327ad957902b638aa4604d93",
          "message": "Merge pull request #329 from igorkim/main\n\nAdd RedirectURI field in TokenOptions structure",
          "timestamp": "2021-12-10T11:41:50+01:00",
          "tree_id": "5a0170415aec4b13fe8a95b73eb67982ed3fa116",
          "url": "https://github.com/Nerzal/gocloak/commit/dd6b55b25888e7b9327ad957902b638aa4604d93"
        },
        "date": 1639133072810,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 82706074,
            "unit": "ns/op\t   50024 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83573742,
            "unit": "ns/op\t   73092 B/op\t     220 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 84790736,
            "unit": "ns/op\t   55755 B/op\t     218 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52308590,
            "unit": "ns/op\t   56123 B/op\t     218 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "392e397a4023a2be4728f6e355994a67af380039",
          "message": "fix naming for authentication executions (#330)",
          "timestamp": "2021-12-10T12:36:34+01:00",
          "tree_id": "332255a05a755794ae73077d7e78b58b8b128362",
          "url": "https://github.com/Nerzal/gocloak/commit/392e397a4023a2be4728f6e355994a67af380039"
        },
        "date": 1639136333092,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 72666968,
            "unit": "ns/op\t   61557 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72946305,
            "unit": "ns/op\t   75236 B/op\t     222 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71538036,
            "unit": "ns/op\t   60323 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 40685151,
            "unit": "ns/op\t   63465 B/op\t     218 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sirockin@gmail.com",
            "name": "Dave Sirockin",
            "username": "sirockin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76b1bd1e3b71ab7f376d5ec41650620c207404af",
          "message": "add `Q` and `EmailVerified` to GetUsersParams (#337)\n\nCo-authored-by: Dave Sirockin <dave@flow-systems.net>",
          "timestamp": "2022-01-24T11:39:20+01:00",
          "tree_id": "0b71fcbb303d817b2feebf7467ab6613b0d20a39",
          "url": "https://github.com/Nerzal/gocloak/commit/76b1bd1e3b71ab7f376d5ec41650620c207404af"
        },
        "date": 1643020922854,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85958892,
            "unit": "ns/op\t   52392 B/op\t     220 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83533600,
            "unit": "ns/op\t   71292 B/op\t     221 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 83754964,
            "unit": "ns/op\t   60714 B/op\t     221 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 49329060,
            "unit": "ns/op\t   55621 B/op\t     218 allocs/op",
            "extra": "24 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "chris@shibumi.dev",
            "name": "Christian Rebischke",
            "username": "shibumi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fa5389b9f83a2be4ee2d372b9d7cbaf54402154",
          "message": "feat: add requiredActionProviderRepresentation (#339)\n\nThis commit adds the requiredActionProviderRepresentation and a function for updating required actions",
          "timestamp": "2022-02-17T14:24:22+01:00",
          "tree_id": "076bec138675a63029ab111614f6522b772a155c",
          "url": "https://github.com/Nerzal/gocloak/commit/7fa5389b9f83a2be4ee2d372b9d7cbaf54402154"
        },
        "date": 1645104439844,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 79408505,
            "unit": "ns/op\t   75061 B/op\t     221 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 80309614,
            "unit": "ns/op\t   69213 B/op\t     220 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 85229091,
            "unit": "ns/op\t   57287 B/op\t     219 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46200397,
            "unit": "ns/op\t   59328 B/op\t     219 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "github@mdrone.de",
            "name": "Merlin Dienst",
            "username": "doktormerlin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4716d38a7db252adb5f3b3b5ebaeb89166538927",
          "message": "Changed ComponentConfig to be a map[string][]string instead of its own struct (#325)\n\n* Feature: #321 ComponentConfig now is a map[string]string to generalize it's usage\r\n\r\n* changed module name\r\n\r\n* changed all nerzal to doktormerlin\r\n\r\n* added replacement directive\r\n\r\n* Added newline to end of file\r\n\r\n* removed replacement directive\r\n\r\n* map[string]string now map[string][]string in ComponentConfig\r\n\r\n* Changed ComponentConfig to be a map[string][]string instead of its own struct\r\n\r\n* Fixed issues caused by renaming. Go and forking just doesnt go well together\r\n\r\n* Renamed some stuff from Nerzal to nerzal\r\n\r\n* tests sleeping 10 seconds again\r\n\r\n* reverted tests\r\n\r\nCo-authored-by: merl_umlaut <merlin.dienst@umlaut.com>",
          "timestamp": "2022-02-17T14:26:26+01:00",
          "tree_id": "b6d7b6ff2bf49073e2e3d44a4cd34fbe8e0fbeca",
          "url": "https://github.com/Nerzal/gocloak/commit/4716d38a7db252adb5f3b3b5ebaeb89166538927"
        },
        "date": 1645104536679,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73474112,
            "unit": "ns/op\t   52667 B/op\t     218 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 79426320,
            "unit": "ns/op\t   60300 B/op\t     220 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 72432054,
            "unit": "ns/op\t   65299 B/op\t     218 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52293455,
            "unit": "ns/op\t   64149 B/op\t     219 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "b55ab25c3e22f9da84028faeb254a9375502c093",
          "message": "ignore gocognit in test files",
          "timestamp": "2022-02-22T17:07:18+01:00",
          "tree_id": "df087a57c4c9e06761fb09a6b2187db1f5c83d4e",
          "url": "https://github.com/Nerzal/gocloak/commit/b55ab25c3e22f9da84028faeb254a9375502c093"
        },
        "date": 1645546205381,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92228484,
            "unit": "ns/op\t   59866 B/op\t     220 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 90883401,
            "unit": "ns/op\t   54122 B/op\t     219 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 90788877,
            "unit": "ns/op\t   63380 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 52479600,
            "unit": "ns/op\t   59701 B/op\t     219 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "c0c3fdca4d0b0c5cecac477552066b50cfbd14c8",
          "message": "upgrade to V11",
          "timestamp": "2022-03-01T10:34:58+01:00",
          "tree_id": "174d10d984a02dd5ccd28333220025ecb7b62729",
          "url": "https://github.com/Nerzal/gocloak/commit/c0c3fdca4d0b0c5cecac477552066b50cfbd14c8"
        },
        "date": 1646127471767,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 95459026,
            "unit": "ns/op\t   61645 B/op\t     221 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 93690640,
            "unit": "ns/op\t   63234 B/op\t     223 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 90154550,
            "unit": "ns/op\t   46215 B/op\t     220 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56046811,
            "unit": "ns/op\t   60192 B/op\t     219 allocs/op",
            "extra": "20 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "77924577+tjarkmeyer@users.noreply.github.com",
            "name": "Tjark Meyer",
            "username": "tjarkmeyer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44d3a1f80082495a5bc11e23f806cb0541741feb",
          "message": "fix: json tags in GetEventsParams (#335) (#340)\n\nCo-authored-by: Tjark Meyer <t.meyer@e-mission.de>",
          "timestamp": "2022-03-01T10:31:56+01:00",
          "tree_id": "1488f732d394854e411f0feee4435447e093737c",
          "url": "https://github.com/Nerzal/gocloak/commit/44d3a1f80082495a5bc11e23f806cb0541741feb"
        },
        "date": 1646127776331,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77091331,
            "unit": "ns/op\t   70689 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77233511,
            "unit": "ns/op\t   62671 B/op\t     219 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 76410301,
            "unit": "ns/op\t   49217 B/op\t     219 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 43413906,
            "unit": "ns/op\t   64435 B/op\t     220 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30870aa195a7975adfcb929c5b90a4100c675a18",
          "message": "Update README.md",
          "timestamp": "2022-03-01T13:02:15+01:00",
          "tree_id": "0d991379ccda946c0dba94fa3e61ff8fb6e92a07",
          "url": "https://github.com/Nerzal/gocloak/commit/30870aa195a7975adfcb929c5b90a4100c675a18"
        },
        "date": 1646136258935,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 64864154,
            "unit": "ns/op\t   60524 B/op\t     215 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 63950068,
            "unit": "ns/op\t   63517 B/op\t     217 allocs/op",
            "extra": "18 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 63464242,
            "unit": "ns/op\t   73776 B/op\t     219 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 35395355,
            "unit": "ns/op\t   66496 B/op\t     217 allocs/op",
            "extra": "34 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "quantonganh@gmail.com",
            "name": "quantonganh",
            "username": "quantonganh"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f92e9c55399685d71f96f3645f802de3d2ca350",
          "message": "token exchange: make requested_subject optional (#343)",
          "timestamp": "2022-03-08T08:54:33+01:00",
          "tree_id": "d6d6d91df11fef2660d91260acf8013052905603",
          "url": "https://github.com/Nerzal/gocloak/commit/4f92e9c55399685d71f96f3645f802de3d2ca350"
        },
        "date": 1646726223639,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80520614,
            "unit": "ns/op\t   59627 B/op\t     218 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76158342,
            "unit": "ns/op\t   61976 B/op\t     222 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79773612,
            "unit": "ns/op\t   60030 B/op\t     217 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46309110,
            "unit": "ns/op\t   70669 B/op\t     220 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fec776484b690e0823d4318415cbeff02387badf",
          "message": "fix(client): remove unnecessary fmt.Print (#344)",
          "timestamp": "2022-03-11T10:22:28+01:00",
          "tree_id": "0b4192ba8c53fcd0abcd40689eb8e095e809f87f",
          "url": "https://github.com/Nerzal/gocloak/commit/fec776484b690e0823d4318415cbeff02387badf"
        },
        "date": 1646990689373,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71365700,
            "unit": "ns/op\t   62275 B/op\t     221 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 80572081,
            "unit": "ns/op\t   70020 B/op\t     219 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 68807842,
            "unit": "ns/op\t   64540 B/op\t     217 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42423852,
            "unit": "ns/op\t   63488 B/op\t     218 allocs/op",
            "extra": "28 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "94b56cad73b9be260a44601a6bb560d6f7ab4a64",
          "message": "update github actions",
          "timestamp": "2022-05-04T18:35:56+02:00",
          "tree_id": "910d356bdac3ba1d0cf96cb67849cd70f4e03962",
          "url": "https://github.com/Nerzal/gocloak/commit/94b56cad73b9be260a44601a6bb560d6f7ab4a64"
        },
        "date": 1651682335180,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 86834484,
            "unit": "ns/op\t   48898 B/op\t     216 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 86836001,
            "unit": "ns/op\t   61004 B/op\t     221 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 87110710,
            "unit": "ns/op\t   71526 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47913477,
            "unit": "ns/op\t   65818 B/op\t     218 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "e32d443550835cf2be738f9886884d5cd6d348de",
          "message": "update direct dependencies",
          "timestamp": "2022-05-04T18:38:01+02:00",
          "tree_id": "03b706e211726692eaa7c45dc521c6f53d576908",
          "url": "https://github.com/Nerzal/gocloak/commit/e32d443550835cf2be738f9886884d5cd6d348de"
        },
        "date": 1651682442544,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 72236492,
            "unit": "ns/op\t   51729 B/op\t     220 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72367704,
            "unit": "ns/op\t   58117 B/op\t     222 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 71710819,
            "unit": "ns/op\t   56758 B/op\t     220 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41149889,
            "unit": "ns/op\t   66854 B/op\t     220 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "b2d9f950b45dec1393bbcc44850bb8e624d86a59",
          "message": "update golang-ci lint action to newest version",
          "timestamp": "2022-05-04T18:39:36+02:00",
          "tree_id": "64537c94abc292243444ed500b3a0433bdef6fc4",
          "url": "https://github.com/Nerzal/gocloak/commit/b2d9f950b45dec1393bbcc44850bb8e624d86a59"
        },
        "date": 1651682521910,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 70718342,
            "unit": "ns/op\t   57311 B/op\t     219 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 70550560,
            "unit": "ns/op\t   66410 B/op\t     221 allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 70659348,
            "unit": "ns/op\t   62901 B/op\t     219 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41978063,
            "unit": "ns/op\t   57036 B/op\t     220 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "3348765652e493e9b2110d27bd54113d75908b89",
          "message": "update install go action to newest version",
          "timestamp": "2022-05-04T18:40:12+02:00",
          "tree_id": "9cb9893d2d7122e6c4cb7c4fcdede1a538317a9c",
          "url": "https://github.com/Nerzal/gocloak/commit/3348765652e493e9b2110d27bd54113d75908b89"
        },
        "date": 1651682579068,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80605121,
            "unit": "ns/op\t   62339 B/op\t     222 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73608046,
            "unit": "ns/op\t   70253 B/op\t     221 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 78537459,
            "unit": "ns/op\t   55375 B/op\t     220 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50987091,
            "unit": "ns/op\t   61495 B/op\t     220 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mpawlowski@users.noreply.github.com",
            "name": "Marcin Pawlowski",
            "username": "mpawlowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "289eed6740763c589dc44bee0a0ba16178371fec",
          "message": " update GetResourcePoliciesParams to use correct filter key (#350)",
          "timestamp": "2022-05-04T21:53:08+02:00",
          "tree_id": "19626bf7dd811fc0cf942c9da131393398557e7b",
          "url": "https://github.com/Nerzal/gocloak/commit/289eed6740763c589dc44bee0a0ba16178371fec"
        },
        "date": 1651694137921,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71480217,
            "unit": "ns/op\t   74522 B/op\t     220 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71955918,
            "unit": "ns/op\t   68379 B/op\t     222 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 70994658,
            "unit": "ns/op\t   56851 B/op\t     221 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41705048,
            "unit": "ns/op\t   72375 B/op\t     221 allocs/op",
            "extra": "30 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "himanshu.malpande@gmail.com",
            "name": "Himanshu Malpande",
            "username": "HimanshuM"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47ca5d67f90cab8d2efc262f5fa1f6e53054f1b3",
          "message": "Added ClientScope ProtocolMappers CRUD (#351)",
          "timestamp": "2022-05-05T10:00:17+02:00",
          "tree_id": "042130b275f99f9cf457172265f7698c21012d9c",
          "url": "https://github.com/Nerzal/gocloak/commit/47ca5d67f90cab8d2efc262f5fa1f6e53054f1b3"
        },
        "date": 1651737779594,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 83072505,
            "unit": "ns/op\t   62422 B/op\t     221 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91332764,
            "unit": "ns/op\t   58006 B/op\t     221 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 86669467,
            "unit": "ns/op\t   72600 B/op\t     221 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 55396409,
            "unit": "ns/op\t   66468 B/op\t     221 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "msdmelo@inf.ufpel.edu.br",
            "name": "Mateus Santos de Melo",
            "username": "mateussm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c740220171ec1414a232fafb2543d213d23b8232",
          "message": "add: full path field (#349)",
          "timestamp": "2022-05-05T10:46:21+02:00",
          "tree_id": "1d2be99346470ea14b153f9a6b4e928bfb4c735b",
          "url": "https://github.com/Nerzal/gocloak/commit/c740220171ec1414a232fafb2543d213d23b8232"
        },
        "date": 1651740525247,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 75481509,
            "unit": "ns/op\t   55396 B/op\t     220 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73372828,
            "unit": "ns/op\t   74990 B/op\t     223 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74513140,
            "unit": "ns/op\t   78169 B/op\t     222 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 45152997,
            "unit": "ns/op\t   65058 B/op\t     222 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@lit.plus",
            "name": "Philipp Nowak",
            "username": "literalplus"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04f3ff43ffe1b5683374a05f8b83fb63ad601589",
          "message": "Add missing endpoints for client scopes -> scope mappings -> client roles (#348)\n\n#348 Add missing endpoints for client scopes -> scope mappings -> client roles",
          "timestamp": "2022-05-10T10:51:56+02:00",
          "tree_id": "9f50b2fa3633c084941fb984d735833b41b983ef",
          "url": "https://github.com/Nerzal/gocloak/commit/04f3ff43ffe1b5683374a05f8b83fb63ad601589"
        },
        "date": 1652172882760,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 89152601,
            "unit": "ns/op\t   54610 B/op\t     225 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 88266469,
            "unit": "ns/op\t   77385 B/op\t     224 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 88491658,
            "unit": "ns/op\t   60559 B/op\t     223 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 63098721,
            "unit": "ns/op\t   68609 B/op\t     225 allocs/op",
            "extra": "18 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49190107+dmnkdmnt@users.noreply.github.com",
            "name": "Dominik Dumont",
            "username": "dmnkdmnt"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9556250acd6a20d04682540e7a40230daaac9ca7",
          "message": "resolve protocol mapper types and builtin protocol mappers on server info (#354)",
          "timestamp": "2022-05-19T13:59:43+02:00",
          "tree_id": "0ccf59556839b12783539482ff14f28a586656cb",
          "url": "https://github.com/Nerzal/gocloak/commit/9556250acd6a20d04682540e7a40230daaac9ca7"
        },
        "date": 1652961769593,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 92195903,
            "unit": "ns/op\t   63526 B/op\t     222 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 91831893,
            "unit": "ns/op\t   70396 B/op\t     222 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 92842482,
            "unit": "ns/op\t   56756 B/op\t     222 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 55249346,
            "unit": "ns/op\t   61928 B/op\t     223 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vovakirishi@gmail.com",
            "name": "Vladimir",
            "username": "VladimirStepanov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c89abf61f250a344b37bd27fb79c64363892a3e",
          "message": "feat: add supporing ecdsa algorithm (#356)\n\n* feat: add supporing es256 algorithm\r\n\r\n* feat: add supporing es256 algorithm in method DecodeAccessTokenCustomClaims\r\n\r\n* fix: rename method\r\n\r\n* fix: fix an algorithm detecting bug\r\n\r\n* refactor: remove code duplicates\r\n\r\n* fix: remove useless println\r\n\r\n* refactor: remove code duplicates\r\n\r\n* test: add tests\r\n\r\n* refactor: add comments\r\n\r\n* refactor: refactor of decodeECDSAPublicKey func\r\n\r\nCo-authored-by: Vladimir Stepanov <v.stepanov@redmadrobot.com>",
          "timestamp": "2022-06-27T15:50:24+02:00",
          "tree_id": "ce8334963734a3b433042a5884415876cfa4095f",
          "url": "https://github.com/Nerzal/gocloak/commit/1c89abf61f250a344b37bd27fb79c64363892a3e"
        },
        "date": 1656337979619,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 78672246,
            "unit": "ns/op\t   64972 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 78230641,
            "unit": "ns/op\t   61238 B/op\t     221 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 78359433,
            "unit": "ns/op\t   65915 B/op\t     222 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47167474,
            "unit": "ns/op\t   52671 B/op\t     220 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ziggo1879@gmail.com",
            "name": "Sven Ziegler",
            "username": "svzieg"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe4f627eaf1bff988ee5df2fd0d0b87daac6c074",
          "message": "feat: add functionality to register, get, list and delete required ac… (#360)\n\n* feat: add functionality to register, get, list and delete required actions\r\n\r\n* fix: golangci-lint errors by using go 1.19 binaries\r\n\r\n* chore: add some more tests\r\n\r\n* chore: rename misspelled key in test",
          "timestamp": "2022-08-11T09:51:44+02:00",
          "tree_id": "e312138c6a8e9906b8c7c575ff8326e588a82c3e",
          "url": "https://github.com/Nerzal/gocloak/commit/fe4f627eaf1bff988ee5df2fd0d0b87daac6c074"
        },
        "date": 1660204462683,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 82452269,
            "unit": "ns/op\t   60774 B/op\t     221 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 79047554,
            "unit": "ns/op\t   79628 B/op\t     222 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 82729958,
            "unit": "ns/op\t   42814 B/op\t     222 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 56870020,
            "unit": "ns/op\t   60842 B/op\t     223 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1137160ec90381be67ca78acafec3f7bbaa8e56d",
          "message": "fix(realm): add webauthn config (#371)",
          "timestamp": "2022-10-12T18:15:09+02:00",
          "tree_id": "a93765bf1eaf3fba95e1513d34a71a4c264c05e2",
          "url": "https://github.com/Nerzal/gocloak/commit/1137160ec90381be67ca78acafec3f7bbaa8e56d"
        },
        "date": 1665591463837,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 75285985,
            "unit": "ns/op\t   55793 B/op\t     220 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 75556873,
            "unit": "ns/op\t   55536 B/op\t     221 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75756430,
            "unit": "ns/op\t   54078 B/op\t     220 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47263445,
            "unit": "ns/op\t   60388 B/op\t     223 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cb779b591064a777c9333313006f6ee680d457b",
          "message": "feat(Realm): get/alter localizations (#372)\n\nCo-authored-by: Dirk Gerretz <dirk@gerretz.de>",
          "timestamp": "2022-10-12T18:15:41+02:00",
          "tree_id": "a0198da1ec7c2dd84229cf7989ab49d50c436fe6",
          "url": "https://github.com/Nerzal/gocloak/commit/2cb779b591064a777c9333313006f6ee680d457b"
        },
        "date": 1665591528069,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 88640377,
            "unit": "ns/op\t   60594 B/op\t     224 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 93325599,
            "unit": "ns/op\t   63607 B/op\t     224 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 90568117,
            "unit": "ns/op\t   55835 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51069803,
            "unit": "ns/op\t   61352 B/op\t     221 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "53079496+ingoaf@users.noreply.github.com",
            "name": "ingoaf",
            "username": "ingoaf"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "287fa81adca19561577f38fa03d586b3ffa5a34d",
          "message": "remove deprecated linter (#369)",
          "timestamp": "2022-10-12T18:16:47+02:00",
          "tree_id": "cb95003d113ba1354822ed5722f0676ddfbf497d",
          "url": "https://github.com/Nerzal/gocloak/commit/287fa81adca19561577f38fa03d586b3ffa5a34d"
        },
        "date": 1665591545446,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71561619,
            "unit": "ns/op\t   65889 B/op\t     222 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71388715,
            "unit": "ns/op\t   62806 B/op\t     220 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74997544,
            "unit": "ns/op\t   53777 B/op\t     221 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 39520749,
            "unit": "ns/op\t   65080 B/op\t     220 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moritz.muecke@aoe.com",
            "name": "Moritz Mücke",
            "username": "moritz-muecke"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f15f3bd541e6a6ba54e5ce1bce8667a68336ee3f",
          "message": "fix(realm): error handling for update required action (#374)",
          "timestamp": "2022-10-12T18:18:17+02:00",
          "tree_id": "b6654ebaaf7251ec582e6b55994e152930e63510",
          "url": "https://github.com/Nerzal/gocloak/commit/f15f3bd541e6a6ba54e5ce1bce8667a68336ee3f"
        },
        "date": 1665591633505,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 73507811,
            "unit": "ns/op\t   62710 B/op\t     220 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 73790814,
            "unit": "ns/op\t   59026 B/op\t     221 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75206305,
            "unit": "ns/op\t   70213 B/op\t     221 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 39929706,
            "unit": "ns/op\t   58572 B/op\t     219 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f04556a7a037f207eb3ae9b4193f426d54f6551",
          "message": "feat(gocloak): add GetCompositeRolesByRoleID (#376)",
          "timestamp": "2022-10-12T18:19:08+02:00",
          "tree_id": "f180c1422591172630d7bd6ab539b34f26904953",
          "url": "https://github.com/Nerzal/gocloak/commit/4f04556a7a037f207eb3ae9b4193f426d54f6551"
        },
        "date": 1665591688874,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 74863393,
            "unit": "ns/op\t   67288 B/op\t     221 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 72627169,
            "unit": "ns/op\t   54220 B/op\t     222 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 72012527,
            "unit": "ns/op\t   73189 B/op\t     221 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 40837251,
            "unit": "ns/op\t   47395 B/op\t     220 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moritz.muecke@aoe.com",
            "name": "Moritz Mücke",
            "username": "moritz-muecke"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e42788eda8ea7e19c85829ab5d17261f002a4075",
          "message": "feat(roles): get groups by client role (#373)\n\n* feat(roles): get groups by client role\r\n\r\n* fix(lint): rename id parameters\r\n\r\n* test: add unit tests for GroupsByRole and GroupsByClientRole",
          "timestamp": "2022-10-12T18:18:43+02:00",
          "tree_id": "7b47c03145c29de73f9312558e37408dc2c542ed",
          "url": "https://github.com/Nerzal/gocloak/commit/e42788eda8ea7e19c85829ab5d17261f002a4075"
        },
        "date": 1665591694908,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84955652,
            "unit": "ns/op\t   63095 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 87664533,
            "unit": "ns/op\t   69095 B/op\t     225 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 86909963,
            "unit": "ns/op\t   64421 B/op\t     223 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47511400,
            "unit": "ns/op\t   59382 B/op\t     222 allocs/op",
            "extra": "22 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "timothee@indie.host",
            "name": "Timothee Gosselin",
            "username": "unteem"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cd6e0f75ba0f7b6be619b0f275894c5d2cc8353",
          "message": "add missing attributes to ProtocolMappersConfig (#363)",
          "timestamp": "2022-10-12T18:19:40+02:00",
          "tree_id": "7ba7347dd1331c30e92da03ffbea3d242fcaf494",
          "url": "https://github.com/Nerzal/gocloak/commit/1cd6e0f75ba0f7b6be619b0f275894c5d2cc8353"
        },
        "date": 1665591763105,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 93442727,
            "unit": "ns/op\t   49521 B/op\t     222 allocs/op",
            "extra": "12 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 92762582,
            "unit": "ns/op\t   48765 B/op\t     220 allocs/op",
            "extra": "12 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 94762775,
            "unit": "ns/op\t   51568 B/op\t     220 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 49406447,
            "unit": "ns/op\t   53768 B/op\t     222 allocs/op",
            "extra": "21 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "favoursmoe@gmail.com",
            "name": "Undefined K",
            "username": "Kyya"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a6a98e02c843c1866c824aa644113df2a06e865",
          "message": "feat: support getting group by path (#375)",
          "timestamp": "2022-10-12T18:20:04+02:00",
          "tree_id": "a9d5027b36794d67a0215ccddad41c47be96f4d5",
          "url": "https://github.com/Nerzal/gocloak/commit/1a6a98e02c843c1866c824aa644113df2a06e865"
        },
        "date": 1665591775264,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 85003254,
            "unit": "ns/op\t   60890 B/op\t     222 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 81974256,
            "unit": "ns/op\t   54711 B/op\t     223 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 85140999,
            "unit": "ns/op\t   50088 B/op\t     221 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 57658433,
            "unit": "ns/op\t   67877 B/op\t     220 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Tolyar@users.noreply.github.com",
            "name": "Tolyar",
            "username": "Tolyar"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4b5d20412546ecd710d3d211f543b201fb0fcd5",
          "message": "GetComponentsWithParams and UpdateComponent added (#359)\n\n* GetComponentsWithParams and test for it\r\n\r\n* Possible fix for GetComponent tests\r\n\r\n* UpdateComponent and tests for it\r\n\r\n* Possible fix for UpdateComponent tests\r\n\r\n* Check component name after UpdateComponent. It should be changed.\r\n\r\n* Allow to get component by ID\r\n\r\n* Add GetComponent for fetch component by ID.\r\n\r\n* GetComponent always return only one component.\r\n\r\n* Fix GetComponents query params\r\n\r\n* Fix whitespace\r\n\r\nCo-authored-by: Vladimir Fidunin <v.fidunin@vk.team>",
          "timestamp": "2022-10-13T10:57:57+02:00",
          "tree_id": "a3d05fc1ce59f40c8c0fad0de00a368d5e58e21e",
          "url": "https://github.com/Nerzal/gocloak/commit/b4b5d20412546ecd710d3d211f543b201fb0fcd5"
        },
        "date": 1665651623286,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 78857345,
            "unit": "ns/op\t   54810 B/op\t     222 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 79474063,
            "unit": "ns/op\t   70240 B/op\t     221 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79939025,
            "unit": "ns/op\t   65022 B/op\t     219 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44646315,
            "unit": "ns/op\t   59058 B/op\t     221 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18f0f3d14cb8dd31a49d357ca37fab0aa8ca337f",
          "message": "WIP: Support for Keycloak 17+ / Version 19 as target (#361)\n\n* accept interfaces, return structs\r\n\r\n* update dependencies\r\n\r\n* update go version in CI\r\n\r\n* Fix linter errors\r\n\r\n* BreakingChange: fix typo in ServerInfoRepresentation\r\n\r\n* BreakingChange: rename RetrospectTokenResult to IntrospectTokenResult\r\n\r\n* fix more linter errors\r\n\r\n* BreakingChange: Bugfix - Issue #358 CreateClientRepresentation does now require a token\r\n\r\n* upgrade for keycloak 19\r\n\r\n* update CI\r\n\r\n* jub\r\n\r\n* cleanup\r\n\r\n* add SendVerifyEmail function\r\n\r\n* test\r\n\r\n* Fix #248\r\n\r\n* Fix realm import (#367)\r\n\r\n* Fix realm import\r\n\r\n* Fix gocloak-realm\r\n\r\n* Add test permissions, policy\r\n\r\n* Change JS policies to client, remove test for uploading JS policy\r\n\r\n* Fix register client tests\r\n\r\nCo-authored-by: Pavol Ipoth <pavol.ipoth@external.t-systems.com>\r\n\r\n* fix tests (#379)\r\n\r\n* fix tests\r\n\r\n* Fix Comment go-linter\r\n\r\n* update dependencies and add nancy ignore case\r\n\r\n* Add -d to make file\r\n\r\nCo-authored-by: Jonas Heinemann <jonas.heinemann@clarilab.de>\r\n\r\n* upgrade gocloak version (#380)\r\n\r\nCo-authored-by: Tobias Theel <tt@fino.digital>\r\nCo-authored-by: p53 <pavol.ipoth@protonmail.com>\r\nCo-authored-by: Pavol Ipoth <pavol.ipoth@external.t-systems.com>\r\nCo-authored-by: Jonas <57955592+JonasHeinemann@users.noreply.github.com>\r\nCo-authored-by: Jonas Heinemann <jonas.heinemann@clarilab.de>\r\nCo-authored-by: WilliPkv <105049959+WilliPkv@users.noreply.github.com>",
          "timestamp": "2022-10-19T14:34:15+02:00",
          "tree_id": "57a9851ba20ccf27d578a783eea661ef45c22d45",
          "url": "https://github.com/Nerzal/gocloak/commit/18f0f3d14cb8dd31a49d357ca37fab0aa8ca337f"
        },
        "date": 1666183014012,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 74286812,
            "unit": "ns/op\t   65727 B/op\t     217 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 74941268,
            "unit": "ns/op\t   74548 B/op\t     221 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 73772205,
            "unit": "ns/op\t   68953 B/op\t     217 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41933081,
            "unit": "ns/op\t   65543 B/op\t     219 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c59ba6ef1f9f187bbb0f80cbda56222a36e77ac5",
          "message": "fix(login): specify openid scope (#396)",
          "timestamp": "2023-01-05T14:34:40+01:00",
          "tree_id": "4c9d18253aa9e9ef2e0d02365a25f825d8375e78",
          "url": "https://github.com/Nerzal/gocloak/commit/c59ba6ef1f9f187bbb0f80cbda56222a36e77ac5"
        },
        "date": 1672925832182,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76115197,
            "unit": "ns/op\t   60420 B/op\t     226 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 82573459,
            "unit": "ns/op\t   63584 B/op\t     226 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74376821,
            "unit": "ns/op\t   55658 B/op\t     227 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 46202054,
            "unit": "ns/op\t   69344 B/op\t     228 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "amir4895@gmail.com",
            "name": "amir4895",
            "username": "amir4895"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94bb9404b0989b12ec89f0ea72f5de735f6d7fa1",
          "message": "Adding new function GetUserBruteForceDetectionStatus to retrieve the … (#388)\n\n* Adding new function GetUserBruteForceDetectionStatus to retrieve the brute force protection status per user\r\n\r\n* code convention\r\n\r\n* code convention\r\n\r\n* code convention\r\n\r\nCo-authored-by: amirlevinzon <amir.levinzon@broadcom.com>",
          "timestamp": "2023-01-09T14:28:25+01:00",
          "tree_id": "a87c088c8e5612cfe09f624608c3042e931c60a2",
          "url": "https://github.com/Nerzal/gocloak/commit/94bb9404b0989b12ec89f0ea72f5de735f6d7fa1"
        },
        "date": 1673271054405,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76274048,
            "unit": "ns/op\t   73196 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76172509,
            "unit": "ns/op\t   55790 B/op\t     228 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75253156,
            "unit": "ns/op\t   77205 B/op\t     227 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41053034,
            "unit": "ns/op\t   70032 B/op\t     227 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "5464641+upils@users.noreply.github.com",
            "name": "Upils",
            "username": "upils"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2ed4a59a4cbf93f274f014375b1eebdf1216334",
          "message": "Add params to GetUsersByRoleName (#392)\n\n* Add params to GetUsersByRoleName\r\n\r\nSigned-off-by: Paul MARS <paul.mars@intrinsec.com>\r\n\r\n* ✅ Add a test case on GetUsersByRoleName\r\n\r\nSigned-off-by: Paul MARS <paul.mars@intrinsec.com>\r\n\r\n* 📌 Pin keycloak version in test to avoid breaking test in newly release keycloak version\r\n\r\nSigned-off-by: Paul MARS <paul.mars@intrinsec.com>\r\n\r\n---------\r\n\r\nSigned-off-by: Paul MARS <paul.mars@intrinsec.com>",
          "timestamp": "2023-02-15T14:01:56+01:00",
          "tree_id": "457cd37974180e12a10df203736eb0cd27aeb9d1",
          "url": "https://github.com/Nerzal/gocloak/commit/b2ed4a59a4cbf93f274f014375b1eebdf1216334"
        },
        "date": 1676466274761,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77661491,
            "unit": "ns/op\t   60274 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 78082637,
            "unit": "ns/op\t   73639 B/op\t     229 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 77081854,
            "unit": "ns/op\t   70384 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42996120,
            "unit": "ns/op\t   67836 B/op\t     227 allocs/op",
            "extra": "25 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "9cd3f14839feea38219224ab49072e6dc71ca1e3",
          "message": "update to glocloak v13",
          "timestamp": "2023-02-22T12:09:23+01:00",
          "tree_id": "47888c650177f3f73463c60e5e25110fd79f6520",
          "url": "https://github.com/Nerzal/gocloak/commit/9cd3f14839feea38219224ab49072e6dc71ca1e3"
        },
        "date": 1677064329488,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77644867,
            "unit": "ns/op\t   54959 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77790144,
            "unit": "ns/op\t   66729 B/op\t     228 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 76842708,
            "unit": "ns/op\t   68270 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42967921,
            "unit": "ns/op\t   61788 B/op\t     226 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "36693488+r3st@users.noreply.github.com",
            "name": "r3st",
            "username": "r3st"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b703322166ecf2bdbdd4c128847f4cb6160f4622",
          "message": "fix(model): wrong value type (#402)\n\nCo-authored-by: Rene Stolle <r.stolle@prosoz.de>",
          "timestamp": "2023-02-28T12:18:24+01:00",
          "tree_id": "390c7b1cbaf18793da25b954cef67ddeb22e2474",
          "url": "https://github.com/Nerzal/gocloak/commit/b703322166ecf2bdbdd4c128847f4cb6160f4622"
        },
        "date": 1677583255449,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76573257,
            "unit": "ns/op\t   60176 B/op\t     226 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77994998,
            "unit": "ns/op\t   80860 B/op\t     228 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 76819466,
            "unit": "ns/op\t   78792 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42486784,
            "unit": "ns/op\t   71974 B/op\t     227 allocs/op",
            "extra": "27 times\n2 procs"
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
          "id": "27921c7833f07a6752ba1d555ab35950bc929167",
          "message": "Bump golang.org/x/net from 0.0.0-20221019024206-cb67ada4b0ad to 0.7.0 (#401)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.0.0-20221019024206-cb67ada4b0ad to 0.7.0.\r\n- [Release notes](https://github.com/golang/net/releases)\r\n- [Commits](https://github.com/golang/net/commits/v0.7.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/net\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-02-28T12:19:05+01:00",
          "tree_id": "095faa3e3b5d9afd6345fef73a9632bb79b6fa21",
          "url": "https://github.com/Nerzal/gocloak/commit/27921c7833f07a6752ba1d555ab35950bc929167"
        },
        "date": 1677583313906,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 74114402,
            "unit": "ns/op\t   67688 B/op\t     228 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 75596020,
            "unit": "ns/op\t   62467 B/op\t     229 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74918498,
            "unit": "ns/op\t   63554 B/op\t     228 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41564602,
            "unit": "ns/op\t   72621 B/op\t     229 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel.tobias@gmx.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "846cfda50dba49abe432cd092f70d4124c34a6ac",
          "message": "update deps (#404)\n\nCo-authored-by: Tobias Theel <tt@fino.digital>",
          "timestamp": "2023-02-28T12:41:43+01:00",
          "tree_id": "1fa28819bab2c198a7b4d15da778f6b39d0376f5",
          "url": "https://github.com/Nerzal/gocloak/commit/846cfda50dba49abe432cd092f70d4124c34a6ac"
        },
        "date": 1677584664524,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 78963475,
            "unit": "ns/op\t   62100 B/op\t     225 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 80138766,
            "unit": "ns/op\t   75806 B/op\t     231 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79611924,
            "unit": "ns/op\t   61514 B/op\t     225 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44791599,
            "unit": "ns/op\t   58525 B/op\t     225 allocs/op",
            "extra": "27 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "19890779+mattkeeler@users.noreply.github.com",
            "name": "mattkeeler",
            "username": "mattkeeler"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64210723be229939e149f15e42616b7b77b74331",
          "message": "Fix token introspection example (#408)",
          "timestamp": "2023-03-21T11:17:02+01:00",
          "tree_id": "3379656686e9de61925b03da962fff183ae54ae8",
          "url": "https://github.com/Nerzal/gocloak/commit/64210723be229939e149f15e42616b7b77b74331"
        },
        "date": 1679393989978,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 80804662,
            "unit": "ns/op\t   67532 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 80300871,
            "unit": "ns/op\t   76770 B/op\t     228 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 79615380,
            "unit": "ns/op\t   79108 B/op\t     226 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44122598,
            "unit": "ns/op\t   67671 B/op\t     226 allocs/op",
            "extra": "26 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ozman4@gmail.com",
            "name": "Mike",
            "username": "osmian"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a521bf02a43a487b0a3212aa3273eb5d15012862",
          "message": "initial (#412)\n\nCo-authored-by: Mike Osmian <mikeosmian@Mikes-MacBook-Pro-2.local>",
          "timestamp": "2023-04-05T12:39:55+02:00",
          "tree_id": "8a5814d4b11c3bb3bb34dd4e17653b8ee04ae9b7",
          "url": "https://github.com/Nerzal/gocloak/commit/a521bf02a43a487b0a3212aa3273eb5d15012862"
        },
        "date": 1680691376598,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 71605610,
            "unit": "ns/op\t   52905 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 71496649,
            "unit": "ns/op\t   83448 B/op\t     229 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 70225929,
            "unit": "ns/op\t   63473 B/op\t     225 allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41413837,
            "unit": "ns/op\t   56668 B/op\t     227 allocs/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2135576,
            "unit": "ns/op\t   36107 B/op\t      97 allocs/op",
            "extra": "549 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2301093,
            "unit": "ns/op\t   35344 B/op\t      97 allocs/op",
            "extra": "523 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2184702,
            "unit": "ns/op\t   36880 B/op\t     119 allocs/op",
            "extra": "600 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2187924,
            "unit": "ns/op\t   37094 B/op\t     119 allocs/op",
            "extra": "572 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 2206436,
            "unit": "ns/op\t   37129 B/op\t     119 allocs/op",
            "extra": "603 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 2288313,
            "unit": "ns/op\t   37120 B/op\t     119 allocs/op",
            "extra": "579 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "19890779+mattkeeler@users.noreply.github.com",
            "name": "mattkeeler",
            "username": "mattkeeler"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21898478be85b381d9c3aa9ebecf66ae21da02bb",
          "message": "add missing fields to GetGroupsParams struct (#413)",
          "timestamp": "2023-04-06T16:50:40+02:00",
          "tree_id": "587f3813c32640e768f189327e15e34e7cd59c2d",
          "url": "https://github.com/Nerzal/gocloak/commit/21898478be85b381d9c3aa9ebecf66ae21da02bb"
        },
        "date": 1680792863214,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 64658432,
            "unit": "ns/op\t   66165 B/op\t     227 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 65802960,
            "unit": "ns/op\t   71792 B/op\t     229 allocs/op",
            "extra": "18 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 64655336,
            "unit": "ns/op\t   56603 B/op\t     224 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 35182746,
            "unit": "ns/op\t   67524 B/op\t     224 allocs/op",
            "extra": "32 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1852328,
            "unit": "ns/op\t   36268 B/op\t      97 allocs/op",
            "extra": "564 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1808766,
            "unit": "ns/op\t   35584 B/op\t      97 allocs/op",
            "extra": "658 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1770875,
            "unit": "ns/op\t   39523 B/op\t     119 allocs/op",
            "extra": "663 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1853824,
            "unit": "ns/op\t   38840 B/op\t     119 allocs/op",
            "extra": "667 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1735783,
            "unit": "ns/op\t   38698 B/op\t     119 allocs/op",
            "extra": "739 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1662970,
            "unit": "ns/op\t   36268 B/op\t     119 allocs/op",
            "extra": "724 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ozman4@gmail.com",
            "name": "Mike",
            "username": "osmian"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff2d01beda367e68a08a55722a355988bf027821",
          "message": "get group and get group by path benchmarks (#414)\n\nCo-authored-by: Mike Osmian <mikeosmian@Mikes-MacBook-Pro-2.local>",
          "timestamp": "2023-04-13T12:35:36+02:00",
          "tree_id": "e46130ec31ab828d239c713d762a3f7e80939cec",
          "url": "https://github.com/Nerzal/gocloak/commit/ff2d01beda367e68a08a55722a355988bf027821"
        },
        "date": 1681382306331,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76492679,
            "unit": "ns/op\t   70417 B/op\t     227 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77244845,
            "unit": "ns/op\t   74266 B/op\t     230 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 76252288,
            "unit": "ns/op\t   78563 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42450136,
            "unit": "ns/op\t   67171 B/op\t     226 allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1654961,
            "unit": "ns/op\t   35814 B/op\t      96 allocs/op",
            "extra": "746 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1613386,
            "unit": "ns/op\t   35066 B/op\t      97 allocs/op",
            "extra": "686 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1608134,
            "unit": "ns/op\t   37441 B/op\t     119 allocs/op",
            "extra": "718 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1584946,
            "unit": "ns/op\t   36629 B/op\t     119 allocs/op",
            "extra": "756 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1507759,
            "unit": "ns/op\t   38182 B/op\t     119 allocs/op",
            "extra": "784 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1560392,
            "unit": "ns/op\t   38369 B/op\t     119 allocs/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1604832,
            "unit": "ns/op\t   35743 B/op\t     135 allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1589651,
            "unit": "ns/op\t   37355 B/op\t     135 allocs/op",
            "extra": "727 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1373990,
            "unit": "ns/op\t   37010 B/op\t     122 allocs/op",
            "extra": "801 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1296871,
            "unit": "ns/op\t   37495 B/op\t     122 allocs/op",
            "extra": "901 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "307427+mweibel@users.noreply.github.com",
            "name": "Michael Weibel",
            "username": "mweibel"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "781427a6df84d524cb60d9aa7d0f1c410eb130df",
          "message": "feat: expose getRequest* methods for custom endpoints (#405)\n\nkeycloak is able to have extensions and it would be nice to not have to\r\nconstruct everything againn and just use a custom endpoint.\r\n\r\nfixes #219",
          "timestamp": "2023-04-13T12:36:45+02:00",
          "tree_id": "4000e46df4ef3091643ba6ac61a42d4d61f71d93",
          "url": "https://github.com/Nerzal/gocloak/commit/781427a6df84d524cb60d9aa7d0f1c410eb130df"
        },
        "date": 1681382370253,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76106122,
            "unit": "ns/op\t   78183 B/op\t     228 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76299014,
            "unit": "ns/op\t   67734 B/op\t     229 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 76508863,
            "unit": "ns/op\t   73548 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 44427758,
            "unit": "ns/op\t   62398 B/op\t     226 allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1741646,
            "unit": "ns/op\t   37077 B/op\t      97 allocs/op",
            "extra": "578 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1684831,
            "unit": "ns/op\t   37416 B/op\t      97 allocs/op",
            "extra": "644 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1697278,
            "unit": "ns/op\t   38516 B/op\t     119 allocs/op",
            "extra": "747 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1671338,
            "unit": "ns/op\t   36081 B/op\t     119 allocs/op",
            "extra": "704 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1648739,
            "unit": "ns/op\t   36491 B/op\t     119 allocs/op",
            "extra": "760 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1580584,
            "unit": "ns/op\t   41676 B/op\t     119 allocs/op",
            "extra": "726 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1698369,
            "unit": "ns/op\t   40119 B/op\t     135 allocs/op",
            "extra": "666 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1565256,
            "unit": "ns/op\t   37827 B/op\t     135 allocs/op",
            "extra": "776 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1382418,
            "unit": "ns/op\t   36915 B/op\t     122 allocs/op",
            "extra": "844 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1322585,
            "unit": "ns/op\t   37500 B/op\t     122 allocs/op",
            "extra": "856 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "tt@fino.digital",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "de1cf0b4d7298bbc47da5e74edc5f815e8740e66",
          "message": "fix lint issue",
          "timestamp": "2023-04-13T13:23:56+02:00",
          "tree_id": "dd843330c9e25f8b9caa1e1d62b230d4773e9a1e",
          "url": "https://github.com/Nerzal/gocloak/commit/de1cf0b4d7298bbc47da5e74edc5f815e8740e66"
        },
        "date": 1681385202112,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 65856158,
            "unit": "ns/op\t   82211 B/op\t     227 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 68576800,
            "unit": "ns/op\t   70032 B/op\t     227 allocs/op",
            "extra": "18 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 65068206,
            "unit": "ns/op\t   67699 B/op\t     227 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 36172440,
            "unit": "ns/op\t   56201 B/op\t     225 allocs/op",
            "extra": "33 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2044875,
            "unit": "ns/op\t   36781 B/op\t      97 allocs/op",
            "extra": "663 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1929172,
            "unit": "ns/op\t   37070 B/op\t      97 allocs/op",
            "extra": "687 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1884471,
            "unit": "ns/op\t   37936 B/op\t     119 allocs/op",
            "extra": "703 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1758944,
            "unit": "ns/op\t   37553 B/op\t     119 allocs/op",
            "extra": "646 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1700164,
            "unit": "ns/op\t   38514 B/op\t     119 allocs/op",
            "extra": "711 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1709772,
            "unit": "ns/op\t   37062 B/op\t     119 allocs/op",
            "extra": "703 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1836242,
            "unit": "ns/op\t   38772 B/op\t     135 allocs/op",
            "extra": "654 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1796161,
            "unit": "ns/op\t   39097 B/op\t     135 allocs/op",
            "extra": "662 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1540371,
            "unit": "ns/op\t   36355 B/op\t     122 allocs/op",
            "extra": "726 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1712400,
            "unit": "ns/op\t   37711 B/op\t     122 allocs/op",
            "extra": "740 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bastian.ike@aoe.com",
            "name": "Bastian",
            "username": "bastianccm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70f6ad9988a208b1ee57cd053af1c7ea6506bd40",
          "message": "fix(client): correct serverinfo endpoint (#382)",
          "timestamp": "2023-05-03T13:54:00+02:00",
          "tree_id": "6716a7b963fcd923c1c8e4b021825fe7404d5476",
          "url": "https://github.com/Nerzal/gocloak/commit/70f6ad9988a208b1ee57cd053af1c7ea6506bd40"
        },
        "date": 1683115058065,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 84420872,
            "unit": "ns/op\t   74837 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 83510846,
            "unit": "ns/op\t   72036 B/op\t     229 allocs/op",
            "extra": "13 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 82095965,
            "unit": "ns/op\t   51410 B/op\t     228 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 48752230,
            "unit": "ns/op\t   72895 B/op\t     227 allocs/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2665099,
            "unit": "ns/op\t   37812 B/op\t      97 allocs/op",
            "extra": "448 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 3006411,
            "unit": "ns/op\t   37814 B/op\t      97 allocs/op",
            "extra": "478 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2445401,
            "unit": "ns/op\t   36674 B/op\t     119 allocs/op",
            "extra": "501 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2595469,
            "unit": "ns/op\t   37334 B/op\t     119 allocs/op",
            "extra": "603 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 2418232,
            "unit": "ns/op\t   37693 B/op\t     119 allocs/op",
            "extra": "516 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 2519735,
            "unit": "ns/op\t   36686 B/op\t     119 allocs/op",
            "extra": "519 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 2367654,
            "unit": "ns/op\t   36403 B/op\t     135 allocs/op",
            "extra": "489 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 2599435,
            "unit": "ns/op\t   38331 B/op\t     135 allocs/op",
            "extra": "482 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 2277134,
            "unit": "ns/op\t   35390 B/op\t     122 allocs/op",
            "extra": "544 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 2231825,
            "unit": "ns/op\t   35599 B/op\t     122 allocs/op",
            "extra": "567 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "brendan@glaulabs.com",
            "name": "Brendan Le Glaunec",
            "username": "Ullaakut"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "640934dd78692930603e556a389a4a6f660d4ac9",
          "message": "feat: add support for resource server settings endpoint (#421)\n\n* feat: add support for resource server settings endpoint\r\n\r\n* fix: endpoint URL\r\n\r\n* test: add unit test",
          "timestamp": "2023-05-04T13:47:47+02:00",
          "tree_id": "76fe866e7dd8d2a1c476db8fa81a7cb30693610b",
          "url": "https://github.com/Nerzal/gocloak/commit/640934dd78692930603e556a389a4a6f660d4ac9"
        },
        "date": 1683201040532,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76248611,
            "unit": "ns/op\t   74022 B/op\t     228 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77325327,
            "unit": "ns/op\t   72413 B/op\t     229 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 77116871,
            "unit": "ns/op\t   75586 B/op\t     229 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42243073,
            "unit": "ns/op\t   77293 B/op\t     227 allocs/op",
            "extra": "26 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1643343,
            "unit": "ns/op\t   36730 B/op\t      97 allocs/op",
            "extra": "807 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1529090,
            "unit": "ns/op\t   37629 B/op\t      97 allocs/op",
            "extra": "716 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1527224,
            "unit": "ns/op\t   37972 B/op\t     119 allocs/op",
            "extra": "793 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1509692,
            "unit": "ns/op\t   37253 B/op\t     119 allocs/op",
            "extra": "788 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1485096,
            "unit": "ns/op\t   37260 B/op\t     119 allocs/op",
            "extra": "703 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1533235,
            "unit": "ns/op\t   36521 B/op\t     119 allocs/op",
            "extra": "830 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1563716,
            "unit": "ns/op\t   39127 B/op\t     135 allocs/op",
            "extra": "703 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1543812,
            "unit": "ns/op\t   36559 B/op\t     135 allocs/op",
            "extra": "657 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1362603,
            "unit": "ns/op\t   36992 B/op\t     122 allocs/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1331493,
            "unit": "ns/op\t   38007 B/op\t     122 allocs/op",
            "extra": "878 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pat@kavatech.de",
            "name": "Patrick Kavajin",
            "username": "pkavajin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f054fd2bdd84045482369ee2abc9d9890f525c61",
          "message": "Allow scripts to be setup for script protocol mappers (#423)",
          "timestamp": "2023-05-10T13:40:58+02:00",
          "tree_id": "5281ea19c915396ecb6f2f8fb546ead9d148aab7",
          "url": "https://github.com/Nerzal/gocloak/commit/f054fd2bdd84045482369ee2abc9d9890f525c61"
        },
        "date": 1683719021290,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76975143,
            "unit": "ns/op\t   62753 B/op\t     226 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77019079,
            "unit": "ns/op\t   78973 B/op\t     230 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 77025067,
            "unit": "ns/op\t   69648 B/op\t     228 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 41749346,
            "unit": "ns/op\t   66092 B/op\t     226 allocs/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1815397,
            "unit": "ns/op\t   36576 B/op\t      97 allocs/op",
            "extra": "640 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1735307,
            "unit": "ns/op\t   38352 B/op\t      97 allocs/op",
            "extra": "608 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1704148,
            "unit": "ns/op\t   37495 B/op\t     119 allocs/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1682748,
            "unit": "ns/op\t   37218 B/op\t     119 allocs/op",
            "extra": "710 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1539798,
            "unit": "ns/op\t   37045 B/op\t     119 allocs/op",
            "extra": "775 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1653407,
            "unit": "ns/op\t   38465 B/op\t     119 allocs/op",
            "extra": "782 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1714027,
            "unit": "ns/op\t   34211 B/op\t     134 allocs/op",
            "extra": "709 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1611795,
            "unit": "ns/op\t   39109 B/op\t     135 allocs/op",
            "extra": "711 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1349249,
            "unit": "ns/op\t   36001 B/op\t     122 allocs/op",
            "extra": "853 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1440588,
            "unit": "ns/op\t   36990 B/op\t     122 allocs/op",
            "extra": "847 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b1503f561fde71a03183a7ef761ecb0f8bc9d9c",
          "message": "Add optional scope(s) to LoginClient function (#424)\n\nCo-authored-by: Tobias Theel <tt@fino.digital>",
          "timestamp": "2023-05-24T15:32:51+02:00",
          "tree_id": "047d812239a6b28ef7381e783861bd6acb0e7b1e",
          "url": "https://github.com/Nerzal/gocloak/commit/7b1503f561fde71a03183a7ef761ecb0f8bc9d9c"
        },
        "date": 1684935355892,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 75791443,
            "unit": "ns/op\t   54423 B/op\t     225 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 75834721,
            "unit": "ns/op\t   69989 B/op\t     231 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 75656345,
            "unit": "ns/op\t   73306 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 47014014,
            "unit": "ns/op\t   62466 B/op\t     226 allocs/op",
            "extra": "27 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1875536,
            "unit": "ns/op\t   36934 B/op\t      97 allocs/op",
            "extra": "624 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1723799,
            "unit": "ns/op\t   37166 B/op\t      97 allocs/op",
            "extra": "715 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1638492,
            "unit": "ns/op\t   38127 B/op\t     119 allocs/op",
            "extra": "753 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1685111,
            "unit": "ns/op\t   37619 B/op\t     119 allocs/op",
            "extra": "753 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1638201,
            "unit": "ns/op\t   36848 B/op\t     119 allocs/op",
            "extra": "837 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1598758,
            "unit": "ns/op\t   38710 B/op\t     119 allocs/op",
            "extra": "752 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1679646,
            "unit": "ns/op\t   36297 B/op\t     135 allocs/op",
            "extra": "679 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1630374,
            "unit": "ns/op\t   35434 B/op\t     135 allocs/op",
            "extra": "733 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1410624,
            "unit": "ns/op\t   37042 B/op\t     122 allocs/op",
            "extra": "744 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1418548,
            "unit": "ns/op\t   36516 B/op\t     122 allocs/op",
            "extra": "855 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mviniciusgc@hotmail.com",
            "name": "Marcos Vinicius Gonçalves Cunha",
            "username": "mviniciusgc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "166f4421c779f1ff62256fcbbc0f6cea2c4a169b",
          "message": "fix: fix RealmRepresentation (#422)",
          "timestamp": "2023-05-24T15:36:58+02:00",
          "tree_id": "2676540dec37d27d4c2f604bbf06e22a5c6f1532",
          "url": "https://github.com/Nerzal/gocloak/commit/166f4421c779f1ff62256fcbbc0f6cea2c4a169b"
        },
        "date": 1684935613614,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 77006958,
            "unit": "ns/op\t   54446 B/op\t     227 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76727364,
            "unit": "ns/op\t   70912 B/op\t     228 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 74025186,
            "unit": "ns/op\t   70965 B/op\t     230 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 42937044,
            "unit": "ns/op\t   69733 B/op\t     227 allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2204188,
            "unit": "ns/op\t   36214 B/op\t      97 allocs/op",
            "extra": "519 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2255011,
            "unit": "ns/op\t   36671 B/op\t      97 allocs/op",
            "extra": "562 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1971098,
            "unit": "ns/op\t   37515 B/op\t     119 allocs/op",
            "extra": "558 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2112257,
            "unit": "ns/op\t   37865 B/op\t     119 allocs/op",
            "extra": "589 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1987367,
            "unit": "ns/op\t   40253 B/op\t     119 allocs/op",
            "extra": "595 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1929044,
            "unit": "ns/op\t   34862 B/op\t     118 allocs/op",
            "extra": "630 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 2024973,
            "unit": "ns/op\t   37305 B/op\t     135 allocs/op",
            "extra": "531 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 2091169,
            "unit": "ns/op\t   35140 B/op\t     135 allocs/op",
            "extra": "579 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1703199,
            "unit": "ns/op\t   38452 B/op\t     122 allocs/op",
            "extra": "646 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1825420,
            "unit": "ns/op\t   37582 B/op\t     122 allocs/op",
            "extra": "568 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "86618610+dmartinol@users.noreply.github.com",
            "name": "Daniele Martinoli",
            "username": "dmartinol"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f08754e193a8043bfc884b4cd95b78eb668ade31",
          "message": "Added APIs to support fine-grained authorization (#432)\n\n* Added APIs to support fine-grained authorization\r\n\r\n* fixed linting error\r\n\r\n* Added test cases\r\nEnabled admin-fine-grained-authz feature\r\nReplaced sleep 10 with loop to wait for health endpoint availability\r\n\r\n* Added test cases\r\nEnabled admin-fine-grained-authz feature\r\nReplaced sleep 10 with loop to wait for health endpoint availability",
          "timestamp": "2023-07-10T11:18:02+02:00",
          "tree_id": "9ffcd7a098ff50e231e58ad0c838c3555324ccc7",
          "url": "https://github.com/Nerzal/gocloak/commit/f08754e193a8043bfc884b4cd95b78eb668ade31"
        },
        "date": 1688980858418,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 66701034,
            "unit": "ns/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 51113,
            "unit": "B/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 66615670,
            "unit": "ns/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 73155,
            "unit": "B/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 229,
            "unit": "allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 67259907,
            "unit": "ns/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 79349,
            "unit": "B/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 229,
            "unit": "allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 37731015,
            "unit": "ns/op",
            "extra": "31 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 58196,
            "unit": "B/op",
            "extra": "31 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "31 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1958678,
            "unit": "ns/op",
            "extra": "536 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36781,
            "unit": "B/op",
            "extra": "536 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "536 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1882863,
            "unit": "ns/op",
            "extra": "585 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35850,
            "unit": "B/op",
            "extra": "585 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "585 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1859019,
            "unit": "ns/op",
            "extra": "651 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37334,
            "unit": "B/op",
            "extra": "651 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "651 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1800453,
            "unit": "ns/op",
            "extra": "658 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36506,
            "unit": "B/op",
            "extra": "658 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "658 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1707190,
            "unit": "ns/op",
            "extra": "633 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36807,
            "unit": "B/op",
            "extra": "633 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "633 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1754974,
            "unit": "ns/op",
            "extra": "704 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37343,
            "unit": "B/op",
            "extra": "704 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "704 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1813738,
            "unit": "ns/op",
            "extra": "572 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38410,
            "unit": "B/op",
            "extra": "572 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "572 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1820424,
            "unit": "ns/op",
            "extra": "651 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37155,
            "unit": "B/op",
            "extra": "651 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "651 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1521250,
            "unit": "ns/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36632,
            "unit": "B/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1566806,
            "unit": "ns/op",
            "extra": "781 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37534,
            "unit": "B/op",
            "extra": "781 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "781 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dmitryzakovyrin@gmail.com",
            "name": "Dmitry Zakovyrin",
            "username": "mopo3ula"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f490d92f4de1b756fa848ee32b3289a6b9d48ec",
          "message": "Added params for getting sessions associated with client (#436)\n\n* Added params GetClientUserSessionsParams for GetClientUserSessions and GetClientOfflineSessions\r\n\r\n* Made the params for the GetClientUserSessions and GetClientOfflineSessions variadic functions\r\n\r\n---------\r\n\r\nCo-authored-by: Dmitry Zakovyrin <dzakovyrin@tdera.ru>",
          "timestamp": "2023-07-25T10:26:00+02:00",
          "tree_id": "b91fdc06eff36c2598c374fc604fb51fba17978f",
          "url": "https://github.com/Nerzal/gocloak/commit/7f490d92f4de1b756fa848ee32b3289a6b9d48ec"
        },
        "date": 1690274024715,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 77099087,
            "unit": "ns/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 74670,
            "unit": "B/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 228,
            "unit": "allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 77337009,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 66836,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 228,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 78008597,
            "unit": "ns/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 58051,
            "unit": "B/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 46428477,
            "unit": "ns/op",
            "extra": "26 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 71492,
            "unit": "B/op",
            "extra": "26 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "26 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1749724,
            "unit": "ns/op",
            "extra": "693 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36660,
            "unit": "B/op",
            "extra": "693 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "693 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1698104,
            "unit": "ns/op",
            "extra": "710 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36679,
            "unit": "B/op",
            "extra": "710 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "710 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1678305,
            "unit": "ns/op",
            "extra": "759 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38150,
            "unit": "B/op",
            "extra": "759 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "759 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1631243,
            "unit": "ns/op",
            "extra": "681 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 34990,
            "unit": "B/op",
            "extra": "681 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "681 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1585412,
            "unit": "ns/op",
            "extra": "798 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37433,
            "unit": "B/op",
            "extra": "798 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "798 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1553481,
            "unit": "ns/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37557,
            "unit": "B/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1663908,
            "unit": "ns/op",
            "extra": "669 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36728,
            "unit": "B/op",
            "extra": "669 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "669 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1613441,
            "unit": "ns/op",
            "extra": "745 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36458,
            "unit": "B/op",
            "extra": "745 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "745 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1403566,
            "unit": "ns/op",
            "extra": "799 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37558,
            "unit": "B/op",
            "extra": "799 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "799 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1433682,
            "unit": "ns/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37528,
            "unit": "B/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "766 times\n2 procs"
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
          "id": "0246ee953b290243d31f7d444270b14988a41106",
          "message": "Bump golang.org/x/net from 0.7.0 to 0.17.0 (#447)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.7.0 to 0.17.0.\r\n- [Commits](https://github.com/golang/net/compare/v0.7.0...v0.17.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/net\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-10-18T09:54:54+02:00",
          "tree_id": "ba2f542136dee5686093de44a78a6a002d9cd329",
          "url": "https://github.com/Nerzal/gocloak/commit/0246ee953b290243d31f7d444270b14988a41106"
        },
        "date": 1697615863523,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 67864121,
            "unit": "ns/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 69028,
            "unit": "B/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 67388291,
            "unit": "ns/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 79062,
            "unit": "B/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 227,
            "unit": "allocs/op",
            "extra": "16 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 67311790,
            "unit": "ns/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 65405,
            "unit": "B/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "16 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 37482803,
            "unit": "ns/op",
            "extra": "32 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 67703,
            "unit": "B/op",
            "extra": "32 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "32 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1822457,
            "unit": "ns/op",
            "extra": "639 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36540,
            "unit": "B/op",
            "extra": "639 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "639 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1800615,
            "unit": "ns/op",
            "extra": "679 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38479,
            "unit": "B/op",
            "extra": "679 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "679 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1853634,
            "unit": "ns/op",
            "extra": "672 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38072,
            "unit": "B/op",
            "extra": "672 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "672 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1815484,
            "unit": "ns/op",
            "extra": "667 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37297,
            "unit": "B/op",
            "extra": "667 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "667 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1680539,
            "unit": "ns/op",
            "extra": "744 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36889,
            "unit": "B/op",
            "extra": "744 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "744 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1675420,
            "unit": "ns/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37773,
            "unit": "B/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "734 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1882501,
            "unit": "ns/op",
            "extra": "588 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37551,
            "unit": "B/op",
            "extra": "588 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "588 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1819189,
            "unit": "ns/op",
            "extra": "642 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39244,
            "unit": "B/op",
            "extra": "642 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "642 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1488807,
            "unit": "ns/op",
            "extra": "734 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37336,
            "unit": "B/op",
            "extra": "734 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "734 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1526150,
            "unit": "ns/op",
            "extra": "724 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 35396,
            "unit": "B/op",
            "extra": "724 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "724 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "johnrowleyster@gmail.com",
            "name": "John Rowley",
            "username": "robbert229"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08a69ff6f3ced539fa378c1a93a90e1da524bc95",
          "message": "chore: upgraded to golang-jwt v5 (#446)",
          "timestamp": "2023-10-18T09:54:25+02:00",
          "tree_id": "ba2f542136dee5686093de44a78a6a002d9cd329",
          "url": "https://github.com/Nerzal/gocloak/commit/08a69ff6f3ced539fa378c1a93a90e1da524bc95"
        },
        "date": 1697615885533,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 79849860,
            "unit": "ns/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 85553,
            "unit": "B/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 229,
            "unit": "allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 78818459,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 84778,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 229,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 79744962,
            "unit": "ns/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 62701,
            "unit": "B/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 228,
            "unit": "allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 47664622,
            "unit": "ns/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 64834,
            "unit": "B/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "25 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2544294,
            "unit": "ns/op",
            "extra": "489 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36756,
            "unit": "B/op",
            "extra": "489 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "489 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2506090,
            "unit": "ns/op",
            "extra": "562 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36787,
            "unit": "B/op",
            "extra": "562 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "562 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 2458770,
            "unit": "ns/op",
            "extra": "517 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 39918,
            "unit": "B/op",
            "extra": "517 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "517 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 2436839,
            "unit": "ns/op",
            "extra": "530 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37555,
            "unit": "B/op",
            "extra": "530 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "530 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 2512276,
            "unit": "ns/op",
            "extra": "568 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37984,
            "unit": "B/op",
            "extra": "568 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "568 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 2340739,
            "unit": "ns/op",
            "extra": "470 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37642,
            "unit": "B/op",
            "extra": "470 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "470 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 2530886,
            "unit": "ns/op",
            "extra": "519 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37773,
            "unit": "B/op",
            "extra": "519 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "519 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 2530541,
            "unit": "ns/op",
            "extra": "432 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36153,
            "unit": "B/op",
            "extra": "432 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "432 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 2115698,
            "unit": "ns/op",
            "extra": "542 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36805,
            "unit": "B/op",
            "extra": "542 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "542 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 2129702,
            "unit": "ns/op",
            "extra": "570 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 35890,
            "unit": "B/op",
            "extra": "570 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "570 times\n2 procs"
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
          "id": "ba0216d8c723ef032b3d573c2ca89b25318d1681",
          "message": "Bump golang.org/x/crypto from 0.14.0 to 0.17.0 (#453)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.14.0 to 0.17.0.\r\n- [Commits](https://github.com/golang/crypto/compare/v0.14.0...v0.17.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/crypto\r\n  dependency-type: direct:production\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-12-19T08:24:31+01:00",
          "tree_id": "3ffcd30a9741d8950c964308ddaaf9fd8e0bfad8",
          "url": "https://github.com/Nerzal/gocloak/commit/ba0216d8c723ef032b3d573c2ca89b25318d1681"
        },
        "date": 1702970799491,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 52374611,
            "unit": "ns/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 69443,
            "unit": "B/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 224,
            "unit": "allocs/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 51212926,
            "unit": "ns/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 65076,
            "unit": "B/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 50956218,
            "unit": "ns/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 79328,
            "unit": "B/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 27611048,
            "unit": "ns/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 73899,
            "unit": "B/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 224,
            "unit": "allocs/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1326227,
            "unit": "ns/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36040,
            "unit": "B/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1177074,
            "unit": "ns/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35819,
            "unit": "B/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1189693,
            "unit": "ns/op",
            "extra": "1074 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36503,
            "unit": "B/op",
            "extra": "1074 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1074 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1208635,
            "unit": "ns/op",
            "extra": "872 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37749,
            "unit": "B/op",
            "extra": "872 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "872 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1107606,
            "unit": "ns/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37850,
            "unit": "B/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1032692,
            "unit": "ns/op",
            "extra": "1150 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36875,
            "unit": "B/op",
            "extra": "1150 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1150 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1040056,
            "unit": "ns/op",
            "extra": "1143 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36736,
            "unit": "B/op",
            "extra": "1143 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1143 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1030274,
            "unit": "ns/op",
            "extra": "1051 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37704,
            "unit": "B/op",
            "extra": "1051 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1051 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 894571,
            "unit": "ns/op",
            "extra": "1208 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36601,
            "unit": "B/op",
            "extra": "1208 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1208 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 953463,
            "unit": "ns/op",
            "extra": "1256 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36943,
            "unit": "B/op",
            "extra": "1256 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1256 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "42344626+tomqwpl@users.noreply.github.com",
            "name": "tomqwpl",
            "username": "tomqwpl"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56fa25b7b0ec5c71e63a359a71c78dd3bf4294b4",
          "message": "Add support for permission_resource_format/permission_resource_matchi… (#461)\n\n* Add support for permission_resource_format/permission_resource_matching_uri\r\n\r\n* lint error",
          "timestamp": "2024-02-01T12:49:10+01:00",
          "tree_id": "00de572b448305fd941838ce5ce506ce70e7233d",
          "url": "https://github.com/Nerzal/gocloak/commit/56fa25b7b0ec5c71e63a359a71c78dd3bf4294b4"
        },
        "date": 1706788288229,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 51614297,
            "unit": "ns/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 83471,
            "unit": "B/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 51051076,
            "unit": "ns/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 68937,
            "unit": "B/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 50098574,
            "unit": "ns/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 83779,
            "unit": "B/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 27362929,
            "unit": "ns/op",
            "extra": "39 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 66679,
            "unit": "B/op",
            "extra": "39 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 223,
            "unit": "allocs/op",
            "extra": "39 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1215140,
            "unit": "ns/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37113,
            "unit": "B/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "938 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1299606,
            "unit": "ns/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35713,
            "unit": "B/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1135225,
            "unit": "ns/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37758,
            "unit": "B/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 117,
            "unit": "allocs/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1213836,
            "unit": "ns/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38021,
            "unit": "B/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1113068,
            "unit": "ns/op",
            "extra": "966 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37798,
            "unit": "B/op",
            "extra": "966 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "966 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1022009,
            "unit": "ns/op",
            "extra": "1180 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37207,
            "unit": "B/op",
            "extra": "1180 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1180 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1003832,
            "unit": "ns/op",
            "extra": "1105 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38056,
            "unit": "B/op",
            "extra": "1105 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1105 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1066671,
            "unit": "ns/op",
            "extra": "1153 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40330,
            "unit": "B/op",
            "extra": "1153 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1153 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 887001,
            "unit": "ns/op",
            "extra": "1264 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37424,
            "unit": "B/op",
            "extra": "1264 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1264 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 923164,
            "unit": "ns/op",
            "extra": "1246 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36203,
            "unit": "B/op",
            "extra": "1246 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1246 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "42344626+tomqwpl@users.noreply.github.com",
            "name": "tomqwpl",
            "username": "tomqwpl"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fec0d9efa6d0bcb06e3f475fb4672790ec16fee0",
          "message": "Add support for users-management-permissions get/put (#463)\n\n* Add support for permission_resource_format/permission_resource_matching_uri\r\n\r\n* lint error\r\n\r\n* Add support for users-management-permissions",
          "timestamp": "2024-02-01T15:40:03+01:00",
          "tree_id": "e42442d74856f3c8b821b57cac59c3f116d9a599",
          "url": "https://github.com/Nerzal/gocloak/commit/fec0d9efa6d0bcb06e3f475fb4672790ec16fee0"
        },
        "date": 1706798532496,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 48944868,
            "unit": "ns/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 70412,
            "unit": "B/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 223,
            "unit": "allocs/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 48511402,
            "unit": "ns/op",
            "extra": "24 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 76370,
            "unit": "B/op",
            "extra": "24 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "24 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 48350990,
            "unit": "ns/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 71646,
            "unit": "B/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 224,
            "unit": "allocs/op",
            "extra": "24 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 27446966,
            "unit": "ns/op",
            "extra": "45 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 65150,
            "unit": "B/op",
            "extra": "45 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 223,
            "unit": "allocs/op",
            "extra": "45 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1302558,
            "unit": "ns/op",
            "extra": "1014 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35275,
            "unit": "B/op",
            "extra": "1014 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "1014 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1189869,
            "unit": "ns/op",
            "extra": "1028 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35615,
            "unit": "B/op",
            "extra": "1028 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "1028 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1213911,
            "unit": "ns/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38207,
            "unit": "B/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1237022,
            "unit": "ns/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37991,
            "unit": "B/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1077 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1082516,
            "unit": "ns/op",
            "extra": "1174 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36179,
            "unit": "B/op",
            "extra": "1174 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1174 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 948908,
            "unit": "ns/op",
            "extra": "1293 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38101,
            "unit": "B/op",
            "extra": "1293 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1293 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1017262,
            "unit": "ns/op",
            "extra": "1098 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37880,
            "unit": "B/op",
            "extra": "1098 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1098 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1028916,
            "unit": "ns/op",
            "extra": "1100 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37866,
            "unit": "B/op",
            "extra": "1100 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 134,
            "unit": "allocs/op",
            "extra": "1100 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 868680,
            "unit": "ns/op",
            "extra": "1303 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36502,
            "unit": "B/op",
            "extra": "1303 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1303 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 921368,
            "unit": "ns/op",
            "extra": "1284 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36422,
            "unit": "B/op",
            "extra": "1284 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "1284 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "theel@denic.de",
            "name": "Tobias Theel"
          },
          "committer": {
            "email": "theel@denic.de",
            "name": "Tobias Theel"
          },
          "distinct": true,
          "id": "f6f314e818ed54ef7c429757d720fa9cd8fc917a",
          "message": "nolint",
          "timestamp": "2024-11-05T10:41:54+01:00",
          "tree_id": "4df5fafc1603efa54b41173b2200e637f20c8858",
          "url": "https://github.com/Nerzal/gocloak/commit/f6f314e818ed54ef7c429757d720fa9cd8fc917a"
        },
        "date": 1730799927552,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 50497884,
            "unit": "ns/op\t   96694 B/op\t     226 allocs/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 50497884,
            "unit": "ns/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 96694,
            "unit": "B/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "20 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 49874307,
            "unit": "ns/op\t   87577 B/op\t     227 allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 49874307,
            "unit": "ns/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87577,
            "unit": "B/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 227,
            "unit": "allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50387759,
            "unit": "ns/op\t   62999 B/op\t     224 allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 50387759,
            "unit": "ns/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 62999,
            "unit": "B/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 224,
            "unit": "allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 26283773,
            "unit": "ns/op\t   74562 B/op\t     225 allocs/op",
            "extra": "42 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 26283773,
            "unit": "ns/op",
            "extra": "42 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 74562,
            "unit": "B/op",
            "extra": "42 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "42 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1302246,
            "unit": "ns/op\t   35577 B/op\t     100 allocs/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1302246,
            "unit": "ns/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35577,
            "unit": "B/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 100,
            "unit": "allocs/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1416248,
            "unit": "ns/op\t   38498 B/op\t     100 allocs/op",
            "extra": "1008 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1416248,
            "unit": "ns/op",
            "extra": "1008 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38498,
            "unit": "B/op",
            "extra": "1008 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 100,
            "unit": "allocs/op",
            "extra": "1008 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1202440,
            "unit": "ns/op\t   38951 B/op\t     116 allocs/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1202440,
            "unit": "ns/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38951,
            "unit": "B/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1281151,
            "unit": "ns/op\t   37844 B/op\t     116 allocs/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1281151,
            "unit": "ns/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37844,
            "unit": "B/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1154457,
            "unit": "ns/op\t   39638 B/op\t     116 allocs/op",
            "extra": "867 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1154457,
            "unit": "ns/op",
            "extra": "867 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39638,
            "unit": "B/op",
            "extra": "867 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "867 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1051527,
            "unit": "ns/op\t   38422 B/op\t     116 allocs/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1051527,
            "unit": "ns/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38422,
            "unit": "B/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1020 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1147973,
            "unit": "ns/op\t   37321 B/op\t     133 allocs/op",
            "extra": "1022 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1147973,
            "unit": "ns/op",
            "extra": "1022 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37321,
            "unit": "B/op",
            "extra": "1022 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "1022 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1133207,
            "unit": "ns/op\t   37030 B/op\t     133 allocs/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1133207,
            "unit": "ns/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37030,
            "unit": "B/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "1039 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1019294,
            "unit": "ns/op\t   37426 B/op\t     123 allocs/op",
            "extra": "1182 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1019294,
            "unit": "ns/op",
            "extra": "1182 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37426,
            "unit": "B/op",
            "extra": "1182 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1182 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 975478,
            "unit": "ns/op\t   35871 B/op\t     123 allocs/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 975478,
            "unit": "ns/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 35871,
            "unit": "B/op",
            "extra": "1158 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1158 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127232498+michael-picpay@users.noreply.github.com",
            "name": "Michael \"Miguel\" Alves",
            "username": "michael-picpay"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f8cdf1e9dc62bf9f4e805dfa2a81cd8018c570c",
          "message": "adding client template fields (#487)\n\n* adding CLient template fields\r\n\r\n* revert removing import",
          "timestamp": "2024-11-05T10:43:44+01:00",
          "tree_id": "6b65b86a4c47a2f77593788c569adf294da0366d",
          "url": "https://github.com/Nerzal/gocloak/commit/8f8cdf1e9dc62bf9f4e805dfa2a81cd8018c570c"
        },
        "date": 1730799984747,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 51770575,
            "unit": "ns/op\t   90685 B/op\t     224 allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 51770575,
            "unit": "ns/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 90685,
            "unit": "B/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 224,
            "unit": "allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 51886359,
            "unit": "ns/op\t   92643 B/op\t     227 allocs/op",
            "extra": "21 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 51886359,
            "unit": "ns/op",
            "extra": "21 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 92643,
            "unit": "B/op",
            "extra": "21 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 227,
            "unit": "allocs/op",
            "extra": "21 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 51427016,
            "unit": "ns/op\t   82036 B/op\t     227 allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 51427016,
            "unit": "ns/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 82036,
            "unit": "B/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 227,
            "unit": "allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 27784068,
            "unit": "ns/op\t   80129 B/op\t     225 allocs/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 27784068,
            "unit": "ns/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 80129,
            "unit": "B/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 225,
            "unit": "allocs/op",
            "extra": "40 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1584564,
            "unit": "ns/op\t   36785 B/op\t     100 allocs/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1584564,
            "unit": "ns/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36785,
            "unit": "B/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 100,
            "unit": "allocs/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1368156,
            "unit": "ns/op\t   37811 B/op\t     101 allocs/op",
            "extra": "889 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1368156,
            "unit": "ns/op",
            "extra": "889 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37811,
            "unit": "B/op",
            "extra": "889 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 101,
            "unit": "allocs/op",
            "extra": "889 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1396640,
            "unit": "ns/op\t   38552 B/op\t     116 allocs/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1396640,
            "unit": "ns/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38552,
            "unit": "B/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1285435,
            "unit": "ns/op\t   38295 B/op\t     116 allocs/op",
            "extra": "885 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1285435,
            "unit": "ns/op",
            "extra": "885 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38295,
            "unit": "B/op",
            "extra": "885 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "885 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1174874,
            "unit": "ns/op\t   36637 B/op\t     116 allocs/op",
            "extra": "1080 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1174874,
            "unit": "ns/op",
            "extra": "1080 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36637,
            "unit": "B/op",
            "extra": "1080 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1080 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1112547,
            "unit": "ns/op\t   37887 B/op\t     116 allocs/op",
            "extra": "1119 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1112547,
            "unit": "ns/op",
            "extra": "1119 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37887,
            "unit": "B/op",
            "extra": "1119 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1119 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1242448,
            "unit": "ns/op\t   36015 B/op\t     133 allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1242448,
            "unit": "ns/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36015,
            "unit": "B/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1146443,
            "unit": "ns/op\t   38238 B/op\t     133 allocs/op",
            "extra": "1024 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1146443,
            "unit": "ns/op",
            "extra": "1024 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38238,
            "unit": "B/op",
            "extra": "1024 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "1024 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1000666,
            "unit": "ns/op\t   36525 B/op\t     123 allocs/op",
            "extra": "1068 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1000666,
            "unit": "ns/op",
            "extra": "1068 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36525,
            "unit": "B/op",
            "extra": "1068 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1068 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1041751,
            "unit": "ns/op\t   36879 B/op\t     123 allocs/op",
            "extra": "1174 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1041751,
            "unit": "ns/op",
            "extra": "1174 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36879,
            "unit": "B/op",
            "extra": "1174 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1174 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "github@hoekwil.com",
            "name": "Nicholas Thompson",
            "username": "ncthompson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d77c7889c3af9633a22eef7b8e2e87c585e07537",
          "message": "Add support for get client scope permissions (#490)\n\nAdd the permissions request for a client scope",
          "timestamp": "2024-11-05T10:44:11+01:00",
          "tree_id": "466442952e4dc3a71d6cdc50ff69636df81808f1",
          "url": "https://github.com/Nerzal/gocloak/commit/d77c7889c3af9633a22eef7b8e2e87c585e07537"
        },
        "date": 1730800002953,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 49768936,
            "unit": "ns/op\t   75103 B/op\t     226 allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 49768936,
            "unit": "ns/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 75103,
            "unit": "B/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 226,
            "unit": "allocs/op",
            "extra": "22 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 49994103,
            "unit": "ns/op\t   89406 B/op\t     228 allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 49994103,
            "unit": "ns/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 89406,
            "unit": "B/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 228,
            "unit": "allocs/op",
            "extra": "22 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 50177287,
            "unit": "ns/op\t   68072 B/op\t     223 allocs/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 50177287,
            "unit": "ns/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 68072,
            "unit": "B/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 223,
            "unit": "allocs/op",
            "extra": "21 times"
          },
          {
            "name": "BenchmarkLoginParallel",
            "value": 26261896,
            "unit": "ns/op\t   84607 B/op\t     223 allocs/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - ns/op",
            "value": 26261896,
            "unit": "ns/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - B/op",
            "value": 84607,
            "unit": "B/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLoginParallel - allocs/op",
            "value": 223,
            "unit": "allocs/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1366646,
            "unit": "ns/op\t   36546 B/op\t     100 allocs/op",
            "extra": "883 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1366646,
            "unit": "ns/op",
            "extra": "883 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36546,
            "unit": "B/op",
            "extra": "883 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 100,
            "unit": "allocs/op",
            "extra": "883 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1228145,
            "unit": "ns/op\t   36116 B/op\t     100 allocs/op",
            "extra": "1018 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1228145,
            "unit": "ns/op",
            "extra": "1018 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36116,
            "unit": "B/op",
            "extra": "1018 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 100,
            "unit": "allocs/op",
            "extra": "1018 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1185300,
            "unit": "ns/op\t   36764 B/op\t     116 allocs/op",
            "extra": "968 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1185300,
            "unit": "ns/op",
            "extra": "968 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36764,
            "unit": "B/op",
            "extra": "968 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "968 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1205173,
            "unit": "ns/op\t   36580 B/op\t     116 allocs/op",
            "extra": "1015 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1205173,
            "unit": "ns/op",
            "extra": "1015 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36580,
            "unit": "B/op",
            "extra": "1015 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1015 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1109177,
            "unit": "ns/op\t   37843 B/op\t     116 allocs/op",
            "extra": "1116 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1109177,
            "unit": "ns/op",
            "extra": "1116 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37843,
            "unit": "B/op",
            "extra": "1116 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1116 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1033563,
            "unit": "ns/op\t   35979 B/op\t     116 allocs/op",
            "extra": "1026 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1033563,
            "unit": "ns/op",
            "extra": "1026 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 35979,
            "unit": "B/op",
            "extra": "1026 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 116,
            "unit": "allocs/op",
            "extra": "1026 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1025337,
            "unit": "ns/op\t   38274 B/op\t     133 allocs/op",
            "extra": "1083 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1025337,
            "unit": "ns/op",
            "extra": "1083 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38274,
            "unit": "B/op",
            "extra": "1083 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "1083 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1062737,
            "unit": "ns/op\t   36106 B/op\t     133 allocs/op",
            "extra": "1093 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1062737,
            "unit": "ns/op",
            "extra": "1093 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36106,
            "unit": "B/op",
            "extra": "1093 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 133,
            "unit": "allocs/op",
            "extra": "1093 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 927818,
            "unit": "ns/op\t   36991 B/op\t     123 allocs/op",
            "extra": "1215 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 927818,
            "unit": "ns/op",
            "extra": "1215 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36991,
            "unit": "B/op",
            "extra": "1215 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1215 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 960905,
            "unit": "ns/op\t   36569 B/op\t     123 allocs/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 960905,
            "unit": "ns/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36569,
            "unit": "B/op",
            "extra": "1231 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1231 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "5280d4123b13c313d1f82d048a4ff535a94e39d4",
          "message": "tests",
          "timestamp": "2026-05-06T20:25:02+02:00",
          "tree_id": "d2e38c3d1a2ba56671dfe2ca47613b80ae403a2f",
          "url": "https://github.com/Nerzal/gocloak/commit/5280d4123b13c313d1f82d048a4ff535a94e39d4"
        },
        "date": 1778092153276,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 91040297,
            "unit": "ns/op\t   82501 B/op\t     186 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 91040297,
            "unit": "ns/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 82501,
            "unit": "B/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 186,
            "unit": "allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77588756,
            "unit": "ns/op\t   89718 B/op\t     187 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 77588756,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 89718,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 187,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1874938,
            "unit": "ns/op\t   35306 B/op\t     103 allocs/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1874938,
            "unit": "ns/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35306,
            "unit": "B/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1619458,
            "unit": "ns/op\t   36474 B/op\t     103 allocs/op",
            "extra": "770 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1619458,
            "unit": "ns/op",
            "extra": "770 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36474,
            "unit": "B/op",
            "extra": "770 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "770 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1585976,
            "unit": "ns/op\t   38277 B/op\t     118 allocs/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1585976,
            "unit": "ns/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38277,
            "unit": "B/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1642162,
            "unit": "ns/op\t   37409 B/op\t     118 allocs/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1642162,
            "unit": "ns/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37409,
            "unit": "B/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "847 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1292599,
            "unit": "ns/op\t   39612 B/op\t     118 allocs/op",
            "extra": "878 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1292599,
            "unit": "ns/op",
            "extra": "878 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39612,
            "unit": "B/op",
            "extra": "878 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "878 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1282535,
            "unit": "ns/op\t   37090 B/op\t     118 allocs/op",
            "extra": "852 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1282535,
            "unit": "ns/op",
            "extra": "852 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37090,
            "unit": "B/op",
            "extra": "852 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "852 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1327018,
            "unit": "ns/op\t   39359 B/op\t     135 allocs/op",
            "extra": "865 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1327018,
            "unit": "ns/op",
            "extra": "865 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39359,
            "unit": "B/op",
            "extra": "865 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "865 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1326670,
            "unit": "ns/op\t   39751 B/op\t     135 allocs/op",
            "extra": "838 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1326670,
            "unit": "ns/op",
            "extra": "838 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39751,
            "unit": "B/op",
            "extra": "838 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "838 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1133908,
            "unit": "ns/op\t   37171 B/op\t     122 allocs/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1133908,
            "unit": "ns/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37171,
            "unit": "B/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "944 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1196419,
            "unit": "ns/op\t   38190 B/op\t     122 allocs/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1196419,
            "unit": "ns/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38190,
            "unit": "B/op",
            "extra": "904 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "904 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "101beebc930f856020ace3abba90decba2eaa4d2",
          "message": "Add more sleep for keycloak startup in CI",
          "timestamp": "2026-05-06T22:07:38+02:00",
          "tree_id": "70aa866326ffd72b75cf30861a20608a2e4f743e",
          "url": "https://github.com/Nerzal/gocloak/commit/101beebc930f856020ace3abba90decba2eaa4d2"
        },
        "date": 1778098215997,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 39780758,
            "unit": "ns/op\t   87473 B/op\t     180 allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 39780758,
            "unit": "ns/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87473,
            "unit": "B/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 39770510,
            "unit": "ns/op\t   79553 B/op\t     182 allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 39770510,
            "unit": "ns/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 79553,
            "unit": "B/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 182,
            "unit": "allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1880676,
            "unit": "ns/op\t   37539 B/op\t     103 allocs/op",
            "extra": "537 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1880676,
            "unit": "ns/op",
            "extra": "537 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37539,
            "unit": "B/op",
            "extra": "537 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "537 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1763027,
            "unit": "ns/op\t   35931 B/op\t     103 allocs/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1763027,
            "unit": "ns/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35931,
            "unit": "B/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1979845,
            "unit": "ns/op\t   37980 B/op\t     118 allocs/op",
            "extra": "579 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1979845,
            "unit": "ns/op",
            "extra": "579 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37980,
            "unit": "B/op",
            "extra": "579 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "579 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1739602,
            "unit": "ns/op\t   37371 B/op\t     118 allocs/op",
            "extra": "722 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1739602,
            "unit": "ns/op",
            "extra": "722 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37371,
            "unit": "B/op",
            "extra": "722 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "722 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1534232,
            "unit": "ns/op\t   39209 B/op\t     118 allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1534232,
            "unit": "ns/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39209,
            "unit": "B/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1608818,
            "unit": "ns/op\t   38028 B/op\t     118 allocs/op",
            "extra": "723 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1608818,
            "unit": "ns/op",
            "extra": "723 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38028,
            "unit": "B/op",
            "extra": "723 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "723 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1743430,
            "unit": "ns/op\t   36495 B/op\t     135 allocs/op",
            "extra": "619 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1743430,
            "unit": "ns/op",
            "extra": "619 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36495,
            "unit": "B/op",
            "extra": "619 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "619 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1420196,
            "unit": "ns/op\t   39415 B/op\t     135 allocs/op",
            "extra": "806 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1420196,
            "unit": "ns/op",
            "extra": "806 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39415,
            "unit": "B/op",
            "extra": "806 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "806 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1163631,
            "unit": "ns/op\t   37124 B/op\t     122 allocs/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1163631,
            "unit": "ns/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37124,
            "unit": "B/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1225591,
            "unit": "ns/op\t   36818 B/op\t     122 allocs/op",
            "extra": "930 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1225591,
            "unit": "ns/op",
            "extra": "930 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36818,
            "unit": "B/op",
            "extra": "930 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "930 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "3c9ca84bff21d10599937da6049df61f291c4cdf",
          "message": "remove codebeat badge as the project has been shut down",
          "timestamp": "2026-05-06T22:09:05+02:00",
          "tree_id": "fdfec5480308bb4a43fcf3fc11bd68b3b43bf2f3",
          "url": "https://github.com/Nerzal/gocloak/commit/3c9ca84bff21d10599937da6049df61f291c4cdf"
        },
        "date": 1778098309701,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 40399514,
            "unit": "ns/op\t   68933 B/op\t     180 allocs/op",
            "extra": "27 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 40399514,
            "unit": "ns/op",
            "extra": "27 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 68933,
            "unit": "B/op",
            "extra": "27 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "27 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 39340993,
            "unit": "ns/op\t   82294 B/op\t     182 allocs/op",
            "extra": "30 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 39340993,
            "unit": "ns/op",
            "extra": "30 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 82294,
            "unit": "B/op",
            "extra": "30 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 182,
            "unit": "allocs/op",
            "extra": "30 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2113567,
            "unit": "ns/op\t   35729 B/op\t     103 allocs/op",
            "extra": "482 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2113567,
            "unit": "ns/op",
            "extra": "482 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35729,
            "unit": "B/op",
            "extra": "482 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "482 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1553745,
            "unit": "ns/op\t   36450 B/op\t     103 allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1553745,
            "unit": "ns/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36450,
            "unit": "B/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1668643,
            "unit": "ns/op\t   38605 B/op\t     118 allocs/op",
            "extra": "763 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1668643,
            "unit": "ns/op",
            "extra": "763 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38605,
            "unit": "B/op",
            "extra": "763 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "763 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1619361,
            "unit": "ns/op\t   39286 B/op\t     118 allocs/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1619361,
            "unit": "ns/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 39286,
            "unit": "B/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "766 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1404255,
            "unit": "ns/op\t   37746 B/op\t     118 allocs/op",
            "extra": "739 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1404255,
            "unit": "ns/op",
            "extra": "739 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37746,
            "unit": "B/op",
            "extra": "739 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "739 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1340771,
            "unit": "ns/op\t   39210 B/op\t     118 allocs/op",
            "extra": "884 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1340771,
            "unit": "ns/op",
            "extra": "884 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39210,
            "unit": "B/op",
            "extra": "884 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "884 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1490624,
            "unit": "ns/op\t   36748 B/op\t     135 allocs/op",
            "extra": "687 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1490624,
            "unit": "ns/op",
            "extra": "687 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36748,
            "unit": "B/op",
            "extra": "687 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "687 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1400627,
            "unit": "ns/op\t   39243 B/op\t     135 allocs/op",
            "extra": "750 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1400627,
            "unit": "ns/op",
            "extra": "750 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39243,
            "unit": "B/op",
            "extra": "750 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "750 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1178553,
            "unit": "ns/op\t   37453 B/op\t     122 allocs/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1178553,
            "unit": "ns/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37453,
            "unit": "B/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "904 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1208388,
            "unit": "ns/op\t   38233 B/op\t     122 allocs/op",
            "extra": "916 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1208388,
            "unit": "ns/op",
            "extra": "916 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38233,
            "unit": "B/op",
            "extra": "916 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "916 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "5507dcd370ee54010887584c8234d6d4e3bab50a",
          "message": "remove fail fast as i want to see all failed tests",
          "timestamp": "2026-05-06T22:11:54+02:00",
          "tree_id": "255499a349e99bc76e45539dd7828ca142c49fee",
          "url": "https://github.com/Nerzal/gocloak/commit/5507dcd370ee54010887584c8234d6d4e3bab50a"
        },
        "date": 1778098489300,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 33655664,
            "unit": "ns/op\t   92731 B/op\t     182 allocs/op",
            "extra": "34 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 33655664,
            "unit": "ns/op",
            "extra": "34 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 92731,
            "unit": "B/op",
            "extra": "34 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 182,
            "unit": "allocs/op",
            "extra": "34 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 33866288,
            "unit": "ns/op\t   83041 B/op\t     181 allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 33866288,
            "unit": "ns/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 83041,
            "unit": "B/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1887289,
            "unit": "ns/op\t   38148 B/op\t     103 allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1887289,
            "unit": "ns/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38148,
            "unit": "B/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1663733,
            "unit": "ns/op\t   34129 B/op\t     103 allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1663733,
            "unit": "ns/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 34129,
            "unit": "B/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1520355,
            "unit": "ns/op\t   38316 B/op\t     118 allocs/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1520355,
            "unit": "ns/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38316,
            "unit": "B/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1541652,
            "unit": "ns/op\t   38047 B/op\t     118 allocs/op",
            "extra": "756 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1541652,
            "unit": "ns/op",
            "extra": "756 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38047,
            "unit": "B/op",
            "extra": "756 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "756 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1315862,
            "unit": "ns/op\t   38373 B/op\t     118 allocs/op",
            "extra": "796 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1315862,
            "unit": "ns/op",
            "extra": "796 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38373,
            "unit": "B/op",
            "extra": "796 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "796 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1447989,
            "unit": "ns/op\t   38424 B/op\t     118 allocs/op",
            "extra": "730 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1447989,
            "unit": "ns/op",
            "extra": "730 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38424,
            "unit": "B/op",
            "extra": "730 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "730 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1553080,
            "unit": "ns/op\t   38362 B/op\t     135 allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1553080,
            "unit": "ns/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38362,
            "unit": "B/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1403192,
            "unit": "ns/op\t   37602 B/op\t     135 allocs/op",
            "extra": "733 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1403192,
            "unit": "ns/op",
            "extra": "733 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37602,
            "unit": "B/op",
            "extra": "733 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "733 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1192049,
            "unit": "ns/op\t   37854 B/op\t     122 allocs/op",
            "extra": "846 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1192049,
            "unit": "ns/op",
            "extra": "846 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37854,
            "unit": "B/op",
            "extra": "846 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "846 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1207218,
            "unit": "ns/op\t   36806 B/op\t     122 allocs/op",
            "extra": "841 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1207218,
            "unit": "ns/op",
            "extra": "841 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36806,
            "unit": "B/op",
            "extra": "841 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "841 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "9f78da5a9e46e60ad1d45c82337db049138df3a0",
          "message": "Update readme to represent new v14 release",
          "timestamp": "2026-05-06T22:13:32+02:00",
          "tree_id": "d26b8af0a96b30969b63dba9b106d433ecef5752",
          "url": "https://github.com/Nerzal/gocloak/commit/9f78da5a9e46e60ad1d45c82337db049138df3a0"
        },
        "date": 1778098599446,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76527166,
            "unit": "ns/op\t   87829 B/op\t     185 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76527166,
            "unit": "ns/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87829,
            "unit": "B/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 185,
            "unit": "allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76498142,
            "unit": "ns/op\t   90779 B/op\t     189 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76498142,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 90779,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 189,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1809842,
            "unit": "ns/op\t   37866 B/op\t     103 allocs/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1809842,
            "unit": "ns/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37866,
            "unit": "B/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "664 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1560669,
            "unit": "ns/op\t   36444 B/op\t     103 allocs/op",
            "extra": "706 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1560669,
            "unit": "ns/op",
            "extra": "706 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36444,
            "unit": "B/op",
            "extra": "706 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "706 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1639880,
            "unit": "ns/op\t   38288 B/op\t     118 allocs/op",
            "extra": "782 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1639880,
            "unit": "ns/op",
            "extra": "782 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38288,
            "unit": "B/op",
            "extra": "782 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "782 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1579923,
            "unit": "ns/op\t   37068 B/op\t     118 allocs/op",
            "extra": "777 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1579923,
            "unit": "ns/op",
            "extra": "777 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37068,
            "unit": "B/op",
            "extra": "777 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "777 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1472636,
            "unit": "ns/op\t   39967 B/op\t     118 allocs/op",
            "extra": "830 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1472636,
            "unit": "ns/op",
            "extra": "830 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39967,
            "unit": "B/op",
            "extra": "830 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "830 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1364363,
            "unit": "ns/op\t   37463 B/op\t     118 allocs/op",
            "extra": "862 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1364363,
            "unit": "ns/op",
            "extra": "862 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37463,
            "unit": "B/op",
            "extra": "862 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "862 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1498249,
            "unit": "ns/op\t   37627 B/op\t     135 allocs/op",
            "extra": "766 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1498249,
            "unit": "ns/op",
            "extra": "766 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37627,
            "unit": "B/op",
            "extra": "766 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "766 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1413458,
            "unit": "ns/op\t   37545 B/op\t     135 allocs/op",
            "extra": "799 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1413458,
            "unit": "ns/op",
            "extra": "799 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37545,
            "unit": "B/op",
            "extra": "799 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "799 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1228170,
            "unit": "ns/op\t   38168 B/op\t     123 allocs/op",
            "extra": "882 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1228170,
            "unit": "ns/op",
            "extra": "882 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38168,
            "unit": "B/op",
            "extra": "882 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "882 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1220656,
            "unit": "ns/op\t   38078 B/op\t     122 allocs/op",
            "extra": "943 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1220656,
            "unit": "ns/op",
            "extra": "943 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38078,
            "unit": "B/op",
            "extra": "943 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "943 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "4df3de5f07be0cf00abcbdf8cdb7aac66c563347",
          "message": "remove obsolete test.json",
          "timestamp": "2026-05-06T22:14:24+02:00",
          "tree_id": "f3022f0530405aa7a6c8282ce18b3c782b059596",
          "url": "https://github.com/Nerzal/gocloak/commit/4df3de5f07be0cf00abcbdf8cdb7aac66c563347"
        },
        "date": 1778098700358,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 79737265,
            "unit": "ns/op\t   91982 B/op\t     187 allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 79737265,
            "unit": "ns/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 91982,
            "unit": "B/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 187,
            "unit": "allocs/op",
            "extra": "13 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 77865068,
            "unit": "ns/op\t   87804 B/op\t     189 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 77865068,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87804,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 189,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1830299,
            "unit": "ns/op\t   37548 B/op\t     103 allocs/op",
            "extra": "631 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1830299,
            "unit": "ns/op",
            "extra": "631 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37548,
            "unit": "B/op",
            "extra": "631 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "631 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1688650,
            "unit": "ns/op\t   37919 B/op\t     103 allocs/op",
            "extra": "668 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1688650,
            "unit": "ns/op",
            "extra": "668 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37919,
            "unit": "B/op",
            "extra": "668 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "668 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1632044,
            "unit": "ns/op\t   38795 B/op\t     118 allocs/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1632044,
            "unit": "ns/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38795,
            "unit": "B/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1702555,
            "unit": "ns/op\t   37711 B/op\t     118 allocs/op",
            "extra": "640 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1702555,
            "unit": "ns/op",
            "extra": "640 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37711,
            "unit": "B/op",
            "extra": "640 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "640 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1534057,
            "unit": "ns/op\t   37866 B/op\t     118 allocs/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1534057,
            "unit": "ns/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37866,
            "unit": "B/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "805 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1390609,
            "unit": "ns/op\t   39414 B/op\t     118 allocs/op",
            "extra": "751 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1390609,
            "unit": "ns/op",
            "extra": "751 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39414,
            "unit": "B/op",
            "extra": "751 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "751 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1601035,
            "unit": "ns/op\t   37832 B/op\t     135 allocs/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1601035,
            "unit": "ns/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37832,
            "unit": "B/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1368211,
            "unit": "ns/op\t   38675 B/op\t     135 allocs/op",
            "extra": "842 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1368211,
            "unit": "ns/op",
            "extra": "842 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38675,
            "unit": "B/op",
            "extra": "842 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "842 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1211380,
            "unit": "ns/op\t   38599 B/op\t     122 allocs/op",
            "extra": "900 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1211380,
            "unit": "ns/op",
            "extra": "900 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38599,
            "unit": "B/op",
            "extra": "900 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "900 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1212162,
            "unit": "ns/op\t   36916 B/op\t     122 allocs/op",
            "extra": "909 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1212162,
            "unit": "ns/op",
            "extra": "909 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36916,
            "unit": "B/op",
            "extra": "909 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "909 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "bcf6d24f4ab4c52cabe53f36525430f313f359d2",
          "message": "upgrade go mod to v14",
          "timestamp": "2026-05-07T18:26:08+02:00",
          "tree_id": "2512d606733c8c4081291d860a94812bf44ac515",
          "url": "https://github.com/Nerzal/gocloak/commit/bcf6d24f4ab4c52cabe53f36525430f313f359d2"
        },
        "date": 1778171426804,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 75028280,
            "unit": "ns/op\t   85639 B/op\t     185 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 75028280,
            "unit": "ns/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 85639,
            "unit": "B/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 185,
            "unit": "allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 75062039,
            "unit": "ns/op\t  103505 B/op\t     189 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 75062039,
            "unit": "ns/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 103505,
            "unit": "B/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 189,
            "unit": "allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1709081,
            "unit": "ns/op\t   37801 B/op\t     104 allocs/op",
            "extra": "661 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1709081,
            "unit": "ns/op",
            "extra": "661 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37801,
            "unit": "B/op",
            "extra": "661 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "661 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1862231,
            "unit": "ns/op\t   35637 B/op\t     103 allocs/op",
            "extra": "606 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1862231,
            "unit": "ns/op",
            "extra": "606 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35637,
            "unit": "B/op",
            "extra": "606 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "606 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1710138,
            "unit": "ns/op\t   37891 B/op\t     118 allocs/op",
            "extra": "776 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1710138,
            "unit": "ns/op",
            "extra": "776 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37891,
            "unit": "B/op",
            "extra": "776 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "776 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1498484,
            "unit": "ns/op\t   36478 B/op\t     118 allocs/op",
            "extra": "690 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1498484,
            "unit": "ns/op",
            "extra": "690 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36478,
            "unit": "B/op",
            "extra": "690 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "690 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1529090,
            "unit": "ns/op\t   38351 B/op\t     118 allocs/op",
            "extra": "806 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1529090,
            "unit": "ns/op",
            "extra": "806 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38351,
            "unit": "B/op",
            "extra": "806 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "806 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1368644,
            "unit": "ns/op\t   36528 B/op\t     118 allocs/op",
            "extra": "744 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1368644,
            "unit": "ns/op",
            "extra": "744 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 36528,
            "unit": "B/op",
            "extra": "744 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "744 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1508397,
            "unit": "ns/op\t   37815 B/op\t     135 allocs/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1508397,
            "unit": "ns/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37815,
            "unit": "B/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1418671,
            "unit": "ns/op\t   39657 B/op\t     135 allocs/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1418671,
            "unit": "ns/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39657,
            "unit": "B/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1213116,
            "unit": "ns/op\t   37704 B/op\t     122 allocs/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1213116,
            "unit": "ns/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37704,
            "unit": "B/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "936 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1200351,
            "unit": "ns/op\t   37750 B/op\t     122 allocs/op",
            "extra": "835 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1200351,
            "unit": "ns/op",
            "extra": "835 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37750,
            "unit": "B/op",
            "extra": "835 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "835 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "distinct": true,
          "id": "df7b0c4a0446acfef40eef341592bb6e1340b27d",
          "message": "yep",
          "timestamp": "2026-05-07T18:30:44+02:00",
          "tree_id": "c8ee6ce7c930f5bdc0445887bd5f0340fd0b49c7",
          "url": "https://github.com/Nerzal/gocloak/commit/df7b0c4a0446acfef40eef341592bb6e1340b27d"
        },
        "date": 1778171630983,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 78363634,
            "unit": "ns/op\t   67898 B/op\t     186 allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 78363634,
            "unit": "ns/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 67898,
            "unit": "B/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 186,
            "unit": "allocs/op",
            "extra": "14 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 78346064,
            "unit": "ns/op\t   79529 B/op\t     184 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 78346064,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 79529,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 184,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1847660,
            "unit": "ns/op\t   35156 B/op\t     103 allocs/op",
            "extra": "561 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1847660,
            "unit": "ns/op",
            "extra": "561 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 35156,
            "unit": "B/op",
            "extra": "561 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "561 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1845848,
            "unit": "ns/op\t   37526 B/op\t     104 allocs/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1845848,
            "unit": "ns/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37526,
            "unit": "B/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "678 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1611626,
            "unit": "ns/op\t   37587 B/op\t     118 allocs/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1611626,
            "unit": "ns/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37587,
            "unit": "B/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "705 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1653896,
            "unit": "ns/op\t   37179 B/op\t     118 allocs/op",
            "extra": "760 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1653896,
            "unit": "ns/op",
            "extra": "760 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37179,
            "unit": "B/op",
            "extra": "760 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "760 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1434285,
            "unit": "ns/op\t   39182 B/op\t     118 allocs/op",
            "extra": "786 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1434285,
            "unit": "ns/op",
            "extra": "786 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39182,
            "unit": "B/op",
            "extra": "786 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "786 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1508865,
            "unit": "ns/op\t   38992 B/op\t     118 allocs/op",
            "extra": "712 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1508865,
            "unit": "ns/op",
            "extra": "712 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38992,
            "unit": "B/op",
            "extra": "712 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "712 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1564999,
            "unit": "ns/op\t   36395 B/op\t     135 allocs/op",
            "extra": "676 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1564999,
            "unit": "ns/op",
            "extra": "676 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36395,
            "unit": "B/op",
            "extra": "676 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "676 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1370479,
            "unit": "ns/op\t   36639 B/op\t     135 allocs/op",
            "extra": "830 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1370479,
            "unit": "ns/op",
            "extra": "830 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36639,
            "unit": "B/op",
            "extra": "830 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "830 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1171047,
            "unit": "ns/op\t   39529 B/op\t     122 allocs/op",
            "extra": "958 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1171047,
            "unit": "ns/op",
            "extra": "958 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 39529,
            "unit": "B/op",
            "extra": "958 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "958 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1207499,
            "unit": "ns/op\t   36793 B/op\t     122 allocs/op",
            "extra": "903 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1207499,
            "unit": "ns/op",
            "extra": "903 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36793,
            "unit": "B/op",
            "extra": "903 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "903 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aflusflas@gmail.com",
            "name": "Dani SG",
            "username": "flusflas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1f57e024837f7e451052a64ee143c801d9968cc",
          "message": "add revokeRefreshToken field to models (#529)",
          "timestamp": "2026-07-07T20:58:32+02:00",
          "tree_id": "f416f4177a08a965f909ce6af132f67111d297f0",
          "url": "https://github.com/Nerzal/gocloak/commit/e1f57e024837f7e451052a64ee143c801d9968cc"
        },
        "date": 1783450971297,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76973935,
            "unit": "ns/op\t  104753 B/op\t     185 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76973935,
            "unit": "ns/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 104753,
            "unit": "B/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 185,
            "unit": "allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76419301,
            "unit": "ns/op\t   72099 B/op\t     186 allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76419301,
            "unit": "ns/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 72099,
            "unit": "B/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 186,
            "unit": "allocs/op",
            "extra": "14 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1951537,
            "unit": "ns/op\t   36411 B/op\t     103 allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1951537,
            "unit": "ns/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36411,
            "unit": "B/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2163320,
            "unit": "ns/op\t   37020 B/op\t     103 allocs/op",
            "extra": "645 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2163320,
            "unit": "ns/op",
            "extra": "645 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37020,
            "unit": "B/op",
            "extra": "645 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "645 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1857256,
            "unit": "ns/op\t   36481 B/op\t     118 allocs/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1857256,
            "unit": "ns/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36481,
            "unit": "B/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "670 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1680943,
            "unit": "ns/op\t   36156 B/op\t     118 allocs/op",
            "extra": "676 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1680943,
            "unit": "ns/op",
            "extra": "676 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36156,
            "unit": "B/op",
            "extra": "676 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "676 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1508486,
            "unit": "ns/op\t   37474 B/op\t     118 allocs/op",
            "extra": "667 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1508486,
            "unit": "ns/op",
            "extra": "667 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37474,
            "unit": "B/op",
            "extra": "667 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "667 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1550166,
            "unit": "ns/op\t   37884 B/op\t     118 allocs/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1550166,
            "unit": "ns/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37884,
            "unit": "B/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1372812,
            "unit": "ns/op\t   38293 B/op\t     135 allocs/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1372812,
            "unit": "ns/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38293,
            "unit": "B/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1383123,
            "unit": "ns/op\t   38047 B/op\t     135 allocs/op",
            "extra": "811 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1383123,
            "unit": "ns/op",
            "extra": "811 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38047,
            "unit": "B/op",
            "extra": "811 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "811 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1188204,
            "unit": "ns/op\t   36182 B/op\t     122 allocs/op",
            "extra": "946 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1188204,
            "unit": "ns/op",
            "extra": "946 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36182,
            "unit": "B/op",
            "extra": "946 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "946 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1220342,
            "unit": "ns/op\t   36908 B/op\t     122 allocs/op",
            "extra": "900 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1220342,
            "unit": "ns/op",
            "extra": "900 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36908,
            "unit": "B/op",
            "extra": "900 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "900 times\n2 procs"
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
          "id": "5bcfe0e4de2fa716d8a760fddd8e5aa246951182",
          "message": "Bump golang.org/x/net from 0.53.0 to 0.55.0 (#527)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.53.0 to 0.55.0.\n- [Commits](https://github.com/golang/net/compare/v0.53.0...v0.55.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/net\n  dependency-version: 0.55.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-07T20:59:05+02:00",
          "tree_id": "2c42969c5877648d8b28d1235e556d2b160c6760",
          "url": "https://github.com/Nerzal/gocloak/commit/5bcfe0e4de2fa716d8a760fddd8e5aa246951182"
        },
        "date": 1783451004192,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 39792813,
            "unit": "ns/op\t   76364 B/op\t     181 allocs/op",
            "extra": "28 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 39792813,
            "unit": "ns/op",
            "extra": "28 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 76364,
            "unit": "B/op",
            "extra": "28 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "28 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 39664504,
            "unit": "ns/op\t   91633 B/op\t     184 allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 39664504,
            "unit": "ns/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 91633,
            "unit": "B/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 184,
            "unit": "allocs/op",
            "extra": "28 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1861322,
            "unit": "ns/op\t   39272 B/op\t     104 allocs/op",
            "extra": "578 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1861322,
            "unit": "ns/op",
            "extra": "578 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39272,
            "unit": "B/op",
            "extra": "578 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "578 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1777956,
            "unit": "ns/op\t   34896 B/op\t     103 allocs/op",
            "extra": "576 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1777956,
            "unit": "ns/op",
            "extra": "576 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 34896,
            "unit": "B/op",
            "extra": "576 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "576 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1749168,
            "unit": "ns/op\t   37308 B/op\t     118 allocs/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1749168,
            "unit": "ns/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37308,
            "unit": "B/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1741212,
            "unit": "ns/op\t   36701 B/op\t     118 allocs/op",
            "extra": "696 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1741212,
            "unit": "ns/op",
            "extra": "696 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 36701,
            "unit": "B/op",
            "extra": "696 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "696 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1447231,
            "unit": "ns/op\t   37191 B/op\t     118 allocs/op",
            "extra": "840 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1447231,
            "unit": "ns/op",
            "extra": "840 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37191,
            "unit": "B/op",
            "extra": "840 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "840 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1424640,
            "unit": "ns/op\t   38178 B/op\t     118 allocs/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1424640,
            "unit": "ns/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38178,
            "unit": "B/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "759 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1447910,
            "unit": "ns/op\t   37711 B/op\t     135 allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1447910,
            "unit": "ns/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37711,
            "unit": "B/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "741 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1371548,
            "unit": "ns/op\t   37687 B/op\t     135 allocs/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1371548,
            "unit": "ns/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37687,
            "unit": "B/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "793 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1197876,
            "unit": "ns/op\t   37760 B/op\t     122 allocs/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1197876,
            "unit": "ns/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37760,
            "unit": "B/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "898 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1216853,
            "unit": "ns/op\t   38218 B/op\t     122 allocs/op",
            "extra": "919 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1216853,
            "unit": "ns/op",
            "extra": "919 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38218,
            "unit": "B/op",
            "extra": "919 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "919 times\n2 procs"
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
          "id": "4615b72d193fcda83c0922b4f03dd02c88f069f1",
          "message": "Bump golang.org/x/crypto from 0.51.0 to 0.52.0 (#530)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.51.0 to 0.52.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.51.0...v0.52.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.52.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-08T14:55:52+02:00",
          "tree_id": "f2a6fa236b7a72654b6907281a68ce9e760c4fab",
          "url": "https://github.com/Nerzal/gocloak/commit/4615b72d193fcda83c0922b4f03dd02c88f069f1"
        },
        "date": 1783515615450,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 36162449,
            "unit": "ns/op\t   85034 B/op\t     181 allocs/op",
            "extra": "33 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 36162449,
            "unit": "ns/op",
            "extra": "33 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 85034,
            "unit": "B/op",
            "extra": "33 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "33 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 33394114,
            "unit": "ns/op\t   87252 B/op\t     181 allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 33394114,
            "unit": "ns/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87252,
            "unit": "B/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2074860,
            "unit": "ns/op\t   36711 B/op\t     103 allocs/op",
            "extra": "555 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2074860,
            "unit": "ns/op",
            "extra": "555 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36711,
            "unit": "B/op",
            "extra": "555 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "555 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2214062,
            "unit": "ns/op\t   38356 B/op\t     104 allocs/op",
            "extra": "594 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2214062,
            "unit": "ns/op",
            "extra": "594 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38356,
            "unit": "B/op",
            "extra": "594 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "594 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 2037488,
            "unit": "ns/op\t   38660 B/op\t     118 allocs/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 2037488,
            "unit": "ns/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38660,
            "unit": "B/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "650 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1675701,
            "unit": "ns/op\t   38153 B/op\t     118 allocs/op",
            "extra": "757 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1675701,
            "unit": "ns/op",
            "extra": "757 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38153,
            "unit": "B/op",
            "extra": "757 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "757 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1507790,
            "unit": "ns/op\t   37575 B/op\t     118 allocs/op",
            "extra": "861 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1507790,
            "unit": "ns/op",
            "extra": "861 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37575,
            "unit": "B/op",
            "extra": "861 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "861 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1384516,
            "unit": "ns/op\t   38430 B/op\t     118 allocs/op",
            "extra": "880 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1384516,
            "unit": "ns/op",
            "extra": "880 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38430,
            "unit": "B/op",
            "extra": "880 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "880 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1574287,
            "unit": "ns/op\t   37018 B/op\t     135 allocs/op",
            "extra": "735 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1574287,
            "unit": "ns/op",
            "extra": "735 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37018,
            "unit": "B/op",
            "extra": "735 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "735 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1452727,
            "unit": "ns/op\t   37533 B/op\t     135 allocs/op",
            "extra": "709 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1452727,
            "unit": "ns/op",
            "extra": "709 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37533,
            "unit": "B/op",
            "extra": "709 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "709 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1246728,
            "unit": "ns/op\t   37260 B/op\t     122 allocs/op",
            "extra": "832 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1246728,
            "unit": "ns/op",
            "extra": "832 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37260,
            "unit": "B/op",
            "extra": "832 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "832 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1254237,
            "unit": "ns/op\t   37616 B/op\t     122 allocs/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1254237,
            "unit": "ns/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37616,
            "unit": "B/op",
            "extra": "828 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "828 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51b1a0212986ea2ed5e517d2f7959ea39129f099",
          "message": "Fix red CI pipeline: non-blocking GoReportCard ping, harden flaky login test (#532)\n\nGoReportCard's /checks endpoint intermittently returns 404, and curl --fail\nwas turning that into a hard job failure on every push to main even though\nthe actual build/tests were fine. Made that step continue-on-error since\nit's a best-effort external notification, not a correctness check.\n\nTest_GetRequestingPartyPermissionDecision was intermittently failing in CI\nwith \"invalid_grant: Invalid user credentials\" right after SetUpTestUser\nsets the shared test user's password. Keycloak's SetPassword call can\nreturn before the credential is actually usable for a direct-grant login,\nso SetUpTestUser now polls with a login until it succeeds before releasing\nother parallel tests to use those credentials.",
          "timestamp": "2026-07-28T09:11:38+02:00",
          "tree_id": "a0a03da2480a5f84d87a491c61354de1bf3bbfbf",
          "url": "https://github.com/Nerzal/gocloak/commit/51b1a0212986ea2ed5e517d2f7959ea39129f099"
        },
        "date": 1785222942121,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 76262810,
            "unit": "ns/op\t   74260 B/op\t     185 allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76262810,
            "unit": "ns/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 74260,
            "unit": "B/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 185,
            "unit": "allocs/op",
            "extra": "15 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 76581964,
            "unit": "ns/op\t   88033 B/op\t     186 allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 76581964,
            "unit": "ns/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 88033,
            "unit": "B/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 186,
            "unit": "allocs/op",
            "extra": "15 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1802977,
            "unit": "ns/op\t   37736 B/op\t     103 allocs/op",
            "extra": "601 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1802977,
            "unit": "ns/op",
            "extra": "601 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37736,
            "unit": "B/op",
            "extra": "601 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "601 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1873648,
            "unit": "ns/op\t   36028 B/op\t     104 allocs/op",
            "extra": "614 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1873648,
            "unit": "ns/op",
            "extra": "614 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36028,
            "unit": "B/op",
            "extra": "614 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "614 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1672065,
            "unit": "ns/op\t   37743 B/op\t     118 allocs/op",
            "extra": "732 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1672065,
            "unit": "ns/op",
            "extra": "732 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37743,
            "unit": "B/op",
            "extra": "732 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "732 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1540651,
            "unit": "ns/op\t   38895 B/op\t     118 allocs/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1540651,
            "unit": "ns/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38895,
            "unit": "B/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "771 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1583589,
            "unit": "ns/op\t   37753 B/op\t     118 allocs/op",
            "extra": "721 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1583589,
            "unit": "ns/op",
            "extra": "721 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37753,
            "unit": "B/op",
            "extra": "721 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "721 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1411577,
            "unit": "ns/op\t   38632 B/op\t     118 allocs/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1411577,
            "unit": "ns/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38632,
            "unit": "B/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "877 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1504598,
            "unit": "ns/op\t   38676 B/op\t     135 allocs/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1504598,
            "unit": "ns/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38676,
            "unit": "B/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1402255,
            "unit": "ns/op\t   40964 B/op\t     135 allocs/op",
            "extra": "747 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1402255,
            "unit": "ns/op",
            "extra": "747 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40964,
            "unit": "B/op",
            "extra": "747 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "747 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1243784,
            "unit": "ns/op\t   39279 B/op\t     122 allocs/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1243784,
            "unit": "ns/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 39279,
            "unit": "B/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1194968,
            "unit": "ns/op\t   36892 B/op\t     122 allocs/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1194968,
            "unit": "ns/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36892,
            "unit": "B/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "914 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2a4c3b9acec3ad2c75719c6d0f15224ab43a846",
          "message": "Fix/ci goreportcard and flaky login test (#533)\n\n* Fix red CI pipeline: non-blocking GoReportCard ping, harden flaky login test\n\nGoReportCard's /checks endpoint intermittently returns 404, and curl --fail\nwas turning that into a hard job failure on every push to main even though\nthe actual build/tests were fine. Made that step continue-on-error since\nit's a best-effort external notification, not a correctness check.\n\nTest_GetRequestingPartyPermissionDecision was intermittently failing in CI\nwith \"invalid_grant: Invalid user credentials\" right after SetUpTestUser\nsets the shared test user's password. Keycloak's SetPassword call can\nreturn before the credential is actually usable for a direct-grant login,\nso SetUpTestUser now polls with a login until it succeeds before releasing\nother parallel tests to use those credentials.\n\n* Retry the login itself in Test_GetRequestingPartyPermissionDecision\n\nThe earlier SetUpTestUser hardening (confirming the password is active\nbefore releasing parallel tests) was not sufficient: verified against a\nlive Keycloak with diagnostic logging, this test's own login can still\noccasionally get a transient \"invalid_grant: Invalid user credentials\"\nunder this suite's concurrent load, purely as a one-off blip (the very\nnext attempt succeeds). Retry the login itself with a short backoff\ninstead of failing on that transient response. Validated with 5\nconsecutive uncached full-suite runs with zero failures.",
          "timestamp": "2026-07-28T10:25:14+02:00",
          "tree_id": "bb6f2908801dce83f04db0937e6bc31f1877b253",
          "url": "https://github.com/Nerzal/gocloak/commit/e2a4c3b9acec3ad2c75719c6d0f15224ab43a846"
        },
        "date": 1785227288161,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 24274086,
            "unit": "ns/op\t   80789 B/op\t     179 allocs/op",
            "extra": "50 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 24274086,
            "unit": "ns/op",
            "extra": "50 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 80789,
            "unit": "B/op",
            "extra": "50 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 179,
            "unit": "allocs/op",
            "extra": "50 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 25246045,
            "unit": "ns/op\t   90978 B/op\t     181 allocs/op",
            "extra": "48 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 25246045,
            "unit": "ns/op",
            "extra": "48 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 90978,
            "unit": "B/op",
            "extra": "48 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "48 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1700627,
            "unit": "ns/op\t   36726 B/op\t     103 allocs/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1700627,
            "unit": "ns/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36726,
            "unit": "B/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "697 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1511923,
            "unit": "ns/op\t   37774 B/op\t     104 allocs/op",
            "extra": "817 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1511923,
            "unit": "ns/op",
            "extra": "817 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37774,
            "unit": "B/op",
            "extra": "817 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "817 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1346907,
            "unit": "ns/op\t   38065 B/op\t     118 allocs/op",
            "extra": "854 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1346907,
            "unit": "ns/op",
            "extra": "854 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38065,
            "unit": "B/op",
            "extra": "854 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "854 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1307082,
            "unit": "ns/op\t   37851 B/op\t     118 allocs/op",
            "extra": "939 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1307082,
            "unit": "ns/op",
            "extra": "939 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37851,
            "unit": "B/op",
            "extra": "939 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "939 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1224171,
            "unit": "ns/op\t   38547 B/op\t     118 allocs/op",
            "extra": "972 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1224171,
            "unit": "ns/op",
            "extra": "972 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 38547,
            "unit": "B/op",
            "extra": "972 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "972 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1128042,
            "unit": "ns/op\t   37104 B/op\t     118 allocs/op",
            "extra": "1005 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1128042,
            "unit": "ns/op",
            "extra": "1005 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37104,
            "unit": "B/op",
            "extra": "1005 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "1005 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1347267,
            "unit": "ns/op\t   37623 B/op\t     135 allocs/op",
            "extra": "819 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1347267,
            "unit": "ns/op",
            "extra": "819 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37623,
            "unit": "B/op",
            "extra": "819 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "819 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1177532,
            "unit": "ns/op\t   36655 B/op\t     135 allocs/op",
            "extra": "874 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1177532,
            "unit": "ns/op",
            "extra": "874 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 36655,
            "unit": "B/op",
            "extra": "874 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "874 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1011405,
            "unit": "ns/op\t   37720 B/op\t     122 allocs/op",
            "extra": "1077 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1011405,
            "unit": "ns/op",
            "extra": "1077 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 37720,
            "unit": "B/op",
            "extra": "1077 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "1077 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1057502,
            "unit": "ns/op\t   39719 B/op\t     123 allocs/op",
            "extra": "1048 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1057502,
            "unit": "ns/op",
            "extra": "1048 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 39719,
            "unit": "B/op",
            "extra": "1048 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "1048 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10058272+romaiiiinnn@users.noreply.github.com",
            "name": "romaiiiinnn",
            "username": "romaiiiinnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b369d36556304538738acd8678386356cb65195",
          "message": "Add authentication execution config (#531)\n\n* add struct & functions to handle authentication configs\n\n* Fix red CI pipeline: non-blocking GoReportCard ping, harden flaky login test\n\nGoReportCard's /checks endpoint intermittently returns 404, and curl --fail\nwas turning that into a hard job failure on every push to main even though\nthe actual build/tests were fine. Made that step continue-on-error since\nit's a best-effort external notification, not a correctness check.\n\nTest_GetRequestingPartyPermissionDecision was intermittently failing in CI\nwith \"invalid_grant: Invalid user credentials\" right after SetUpTestUser\nsets the shared test user's password. Keycloak's SetPassword call can\nreturn before the credential is actually usable for a direct-grant login,\nso SetUpTestUser now polls with a login until it succeeds before releasing\nother parallel tests to use those credentials.\n\n* Align authenticator config naming with Keycloak conventions, return config ID, add tests\n\n- Rename CreateAuthenticationConfig/GetAuthenticationConfig/UpdateAuthenticationConfig/\n  DeleteAuthenticationConfig to CreateAuthenticatorConfig/GetAuthenticatorConfig/\n  UpdateAuthenticatorConfig/DeleteAuthenticatorConfig to match the\n  AuthenticatorConfigRepresentation model name and Keycloak's own\n  AuthenticationManagementResource naming (getAuthenticatorConfig,\n  updateAuthenticatorConfig, removeAuthenticatorConfig,\n  getAuthenticatorConfigDescription).\n- CreateAuthenticatorConfig and CreateAuthenticationExecutionConfig now return the\n  server-generated config ID (via the Location header), since it's otherwise\n  unobtainable for a standalone config and required by Get/Update/Delete.\n- Regenerate gocloak_iface.go accordingly.\n- Add integration tests covering the create/get/update/delete round trip for both\n  the standalone authenticator config endpoints and the execution-scoped config\n  endpoints, verified against a real Keycloak instance.\n\n* Retry the login itself in Test_GetRequestingPartyPermissionDecision\n\nMerging in the upstream CI fix branch only hardened SetUpTestUser, which\nwas not sufficient on its own: reproduced the transient\n\"invalid_grant: Invalid user credentials\" again afterward. Retry the\nlogin itself with a short backoff instead, validated with repeated\nuncached full-suite runs against a live Keycloak.\n\n---------\n\nCo-authored-by: Nerzal <tobias.theel@noobygames.de>",
          "timestamp": "2026-07-28T13:19:13+02:00",
          "tree_id": "3b5afa9be2a42d5c9bf605daa9e56752c39d9caf",
          "url": "https://github.com/Nerzal/gocloak/commit/0b369d36556304538738acd8678386356cb65195"
        },
        "date": 1785237738226,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 59099390,
            "unit": "ns/op\t   76612 B/op\t     184 allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 59099390,
            "unit": "ns/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 76612,
            "unit": "B/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 184,
            "unit": "allocs/op",
            "extra": "18 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 59502520,
            "unit": "ns/op\t   98953 B/op\t     188 allocs/op",
            "extra": "19 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 59502520,
            "unit": "ns/op",
            "extra": "19 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 98953,
            "unit": "B/op",
            "extra": "19 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 188,
            "unit": "allocs/op",
            "extra": "19 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1969727,
            "unit": "ns/op\t   36349 B/op\t     103 allocs/op",
            "extra": "538 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1969727,
            "unit": "ns/op",
            "extra": "538 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36349,
            "unit": "B/op",
            "extra": "538 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "538 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1880109,
            "unit": "ns/op\t   37741 B/op\t     104 allocs/op",
            "extra": "674 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1880109,
            "unit": "ns/op",
            "extra": "674 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37741,
            "unit": "B/op",
            "extra": "674 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "674 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1712531,
            "unit": "ns/op\t   38864 B/op\t     118 allocs/op",
            "extra": "680 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1712531,
            "unit": "ns/op",
            "extra": "680 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38864,
            "unit": "B/op",
            "extra": "680 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "680 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1700555,
            "unit": "ns/op\t   38234 B/op\t     118 allocs/op",
            "extra": "720 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1700555,
            "unit": "ns/op",
            "extra": "720 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38234,
            "unit": "B/op",
            "extra": "720 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "720 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1470384,
            "unit": "ns/op\t   37680 B/op\t     118 allocs/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1470384,
            "unit": "ns/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37680,
            "unit": "B/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "758 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1468057,
            "unit": "ns/op\t   39037 B/op\t     118 allocs/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1468057,
            "unit": "ns/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39037,
            "unit": "B/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "792 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1677062,
            "unit": "ns/op\t   37043 B/op\t     135 allocs/op",
            "extra": "708 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1677062,
            "unit": "ns/op",
            "extra": "708 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37043,
            "unit": "B/op",
            "extra": "708 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "708 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1602837,
            "unit": "ns/op\t   38561 B/op\t     135 allocs/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1602837,
            "unit": "ns/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38561,
            "unit": "B/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1405600,
            "unit": "ns/op\t   38465 B/op\t     122 allocs/op",
            "extra": "876 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1405600,
            "unit": "ns/op",
            "extra": "876 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38465,
            "unit": "B/op",
            "extra": "876 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "876 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1336257,
            "unit": "ns/op\t   36008 B/op\t     122 allocs/op",
            "extra": "832 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1336257,
            "unit": "ns/op",
            "extra": "832 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36008,
            "unit": "B/op",
            "extra": "832 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "832 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "82746056+nomzam0@users.noreply.github.com",
            "name": "Nomzamo Mnguni",
            "username": "nomzam0"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fe18eea824dde1094be5e3c13255f20df2a1fea",
          "message": "Add SetServerVersion func (#526)\n\n* Add SetServerVersion func\n\n* Fix red CI pipeline: non-blocking GoReportCard ping, harden flaky login test\n\nGoReportCard's /checks endpoint intermittently returns 404, and curl --fail\nwas turning that into a hard job failure on every push to main even though\nthe actual build/tests were fine. Made that step continue-on-error since\nit's a best-effort external notification, not a correctness check.\n\nTest_GetRequestingPartyPermissionDecision was intermittently failing in CI\nwith \"invalid_grant: Invalid user credentials\" right after SetUpTestUser\nsets the shared test user's password. Keycloak's SetPassword call can\nreturn before the credential is actually usable for a direct-grant login,\nso SetUpTestUser now polls with a login until it succeeds before releasing\nother parallel tests to use those credentials.\n\n* Regenerate GoCloakIface to include GetServerVersion\n\n* Retry the login itself in Test_GetRequestingPartyPermissionDecision\n\nThe SetUpTestUser hardening from the merged upstream fix branch was not\nsufficient on its own: reproduced the transient\n\"invalid_grant: Invalid user credentials\" again afterward. Retry the\nlogin itself with a short backoff instead. Validated with 5 consecutive\nuncached full-suite runs against a live Keycloak, all green.\n\n---------\n\nCo-authored-by: Nomzamo Mnguni <nomzamo@entersekt.com>\nCo-authored-by: Nerzal <tobias.theel@noobygames.de>",
          "timestamp": "2026-07-28T13:20:05+02:00",
          "tree_id": "7e517cdce1a80f5b031a34bc3b969b881c71ca97",
          "url": "https://github.com/Nerzal/gocloak/commit/7fe18eea824dde1094be5e3c13255f20df2a1fea"
        },
        "date": 1785237771807,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 34700138,
            "unit": "ns/op\t   87485 B/op\t     181 allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 34700138,
            "unit": "ns/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87485,
            "unit": "B/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 35872539,
            "unit": "ns/op\t   78303 B/op\t     181 allocs/op",
            "extra": "36 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 35872539,
            "unit": "ns/op",
            "extra": "36 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 78303,
            "unit": "B/op",
            "extra": "36 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "36 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1765604,
            "unit": "ns/op\t   36972 B/op\t     103 allocs/op",
            "extra": "574 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1765604,
            "unit": "ns/op",
            "extra": "574 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36972,
            "unit": "B/op",
            "extra": "574 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "574 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1628092,
            "unit": "ns/op\t   39174 B/op\t     104 allocs/op",
            "extra": "680 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1628092,
            "unit": "ns/op",
            "extra": "680 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39174,
            "unit": "B/op",
            "extra": "680 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 104,
            "unit": "allocs/op",
            "extra": "680 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1514624,
            "unit": "ns/op\t   37672 B/op\t     118 allocs/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1514624,
            "unit": "ns/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 37672,
            "unit": "B/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "668 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1471611,
            "unit": "ns/op\t   38353 B/op\t     118 allocs/op",
            "extra": "800 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1471611,
            "unit": "ns/op",
            "extra": "800 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 38353,
            "unit": "B/op",
            "extra": "800 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "800 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1375178,
            "unit": "ns/op\t   37991 B/op\t     118 allocs/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1375178,
            "unit": "ns/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37991,
            "unit": "B/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "885 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1393197,
            "unit": "ns/op\t   37500 B/op\t     118 allocs/op",
            "extra": "870 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1393197,
            "unit": "ns/op",
            "extra": "870 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 37500,
            "unit": "B/op",
            "extra": "870 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "870 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1579591,
            "unit": "ns/op\t   38927 B/op\t     135 allocs/op",
            "extra": "716 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1579591,
            "unit": "ns/op",
            "extra": "716 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 38927,
            "unit": "B/op",
            "extra": "716 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "716 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1418455,
            "unit": "ns/op\t   37429 B/op\t     135 allocs/op",
            "extra": "867 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1418455,
            "unit": "ns/op",
            "extra": "867 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 37429,
            "unit": "B/op",
            "extra": "867 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 135,
            "unit": "allocs/op",
            "extra": "867 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1146012,
            "unit": "ns/op\t   36430 B/op\t     122 allocs/op",
            "extra": "1050 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1146012,
            "unit": "ns/op",
            "extra": "1050 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 36430,
            "unit": "B/op",
            "extra": "1050 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "1050 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1161982,
            "unit": "ns/op\t   38551 B/op\t     122 allocs/op",
            "extra": "960 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1161982,
            "unit": "ns/op",
            "extra": "960 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 38551,
            "unit": "B/op",
            "extra": "960 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "960 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "063b73ed3ba8bea3794a3028753192859f703cad",
          "message": "Fix error typing, key rotation, version race and URL escaping; slim down API (#539)\n\n* add included.custom.audience to ProtocolMappersConfig\n\nFixes #536\n\n* replace opentracing with opentelemetry propagation\n\nopentracing-go is archived and EOL. Tracing headers are now injected with an\nOpenTelemetry TextMapPropagator: the one attached via WithPropagator, or the\nglobal propagator (otel.GetTextMapPropagator) by default.\n\nBREAKING CHANGE: WithTracer(ctx, opentracing.Tracer) is replaced by\nWithPropagator(ctx, propagation.TextMapPropagator).\n\nFixes #534\n\n* add code graph\n\n* Fix error typing, key rotation, version race and URL escaping; slim down API\n\nFixes:\n- checkForError now sets APIError.Type from the HTTP error body, so\n  invalid_grant responses are reported as APIErrTypeInvalidGrant\n- DecodeAccessToken refetches the realm certs on an unknown kid\n  (rate limited to once per 30s), so key rotation no longer breaks\n  token validation until the cache expires\n- GetServerVersion is guarded by a mutex and returns an error instead\n  of panicking when serverinfo has no systemInfo\n- realm and ID path segments are escaped, so IDs containing \"/\", \"?\"\n  or \"..\" can no longer change the requested endpoint\n- LoginClient sends all given scopes instead of only the first one\n\nCleanup (breaking, v14):\n- remove opentracing integration (WithTracer), pkg/errors and ksuid\n- remove StringP/BoolP/IntP/Int32P/Int64P/Float32P/Float64P in favor of Ptr\n- remove deprecated AddClientRoleToUser, AddClientRoleToGroup,\n  DeleteClientRoleFromUser\n- GetRequestingPartyPermissions returns []RequestingPartyPermission\n- add generic doRequest/doRequestPtr helpers and use them in 127 methods\n- stop tracking .scannerwork output\n\nAdds httptest based unit tests that run without Keycloak.\n\n* Tighten golangci-lint config, update CI and tooling\n\nCI:\n- pin golangci-lint v2.15.0, bump actions (checkout v7, setup-go v7,\n  codeql v4, codecov v7)\n- govulncheck as its own job, also runs weekly on a schedule\n- test against oldstable and stable Go\n- least-privilege permissions, cancel superseded runs\n- wait for Keycloak health check instead of sleep 30\n- add Dependabot for GitHub Actions and Go modules\n\nLint:\n- standard linters plus errorlint, gocritic, testifylint, modernize,\n  thelper, nolintlint and more; tests are linted too\n- gocognit/gocyclo threshold 15, gofumpt formatter\n- fix all findings\n\nGo 1.26 is now the minimum version (1.25 is out of support).\nPtr is removed in favor of the Go 1.26 builtin new(expr).\nECDSA keys are built via ecdsa.ParseUncompressedPublicKey, which\nalso rejects points that are not on the curve.\n\n* Run tests against Keycloak 26.8.2 and harden integration tests\n\nTest infrastructure:\n- Dockerfile/compose: Keycloak 26.8.2 via KEYCLOAK_VERSION build arg,\n  KC_BOOTSTRAP_ADMIN_* instead of deprecated KEYCLOAK_ADMIN*, single\n  feature list (docker, scripts, admin-fine-grained-authz:v1), readiness\n  healthcheck on /health/ready\n- run-tests.sh: bash shebang, propagate go test exit code, join multiple\n  test names with |, wait for health, test ./...\n- CI: Keycloak version matrix with non-blocking nightly job, test ./...\n- realm: audience mapper on gocloak client (introspection audience check\n  since 26.6.2)\n\nLibrary fixes:\n- GetComponent requested components%2F<id> after segment escaping\n- UpdatePermission panicked on nil Type\n\nTests:\n- adapt to 26.8 offline token exp and introspection audience check\n- restore brute force realm settings, fix assertions that could never fail\n- replace count/position based checks that raced with parallel tests\n- random names and early cleanup for IdPs, policies, scopes, mappers, flows\n- make error/revoke/password/user-profile tests assert real behavior\n\n* Add integration tests for organization members, identity providers, invitations and groups\n\n* Add integration tests for previously untested client methods\n\nCover realm role by-id and composite getters, client role and client scope updates, client-scope realm role mappings, scope permissions, policy type filtering, users management permissions, components, credential reordering, identity provider mapper, group by path and child group paging, public client logout, token exchange and several error paths.\n\n* Add unit tests for models, utils, errors and jwx; fix found bugs\n\n- StringOrArray.MarshalJSON uses a value receiver so non-addressable values marshal as a string\n- EnforcedString keeps non-string JSON as raw text and ignores null\n- AuthorizationParameters.ResponseType serializes as response_type\n- jwx: decode token header as base64url, reject nil JWK fields instead of panicking\n- client_unit_test: restore certsMinRefreshInterval via t.Cleanup\n- benchmarks: b.Loop, b.Fatal, logout per login, fresh token for group teardown\n\n* Fix version comparison, token exchange and transport error unwrapping\n\n- compareVersions: normalize \"v\" prefix and vendor builds such as\n  26.0.10.redhat-00001 to major.minor.patch, both took the wrong branch\n- LoginClientTokenExchange: send subject_token_type and only send audience\n  when a target client is given, standard token exchange (26.2+) rejected\n  the request before\n- APIError: keep the transport error and implement Unwrap, so\n  errors.Is(err, context.Canceled) works\n- GetOrganizationInvitationsParams.Status uses InvitationStatus\n- document that resending an organization invitation replaces its id\n  and that direct naked impersonation needs legacy token exchange v1\n- drop duplicate idOfGroup test helper\n\n* Strengthen integration test assertions with read-back verification\n\nVerify add/update/delete calls by re-fetching state (roles, composites,\ngroups, users, realms, organizations, required actions, IdP mappers),\ncheck sessions/refresh tokens are invalid after logout and consent\nrevocation, assert exact IDs instead of minimum counts in organization\ntests, check HTTP status codes instead of error strings, use Keycloak's\nown discovery document for the OIDC import test and a non-expiring SAML\nmetadata fixture.\n\n* Require mail sending to succeed and drop duplicate test helper\n\n* Enable Keycloak preview features in tests, test naked impersonation, drop duplicate mapper getter\n\nThe test server now runs with all preview features, so legacy token exchange v1\nis available and DirectNakedImpersonationTokenExchange is tested end to end.\nGetIdentityProviderMapper is removed in favor of GetIdentityProviderMapperByID,\nwhich calls the same endpoint. The generated interface is refreshed.\n\n* Fix query params, panics and cert refresh; drop version branch and copied request code\n\n- GetEvents/GetAdminEvents/GetUserPermissions: list filters are sent as repeated\n  query parameters and scalar filters as strings, so filtering no longer fails\n  with a JSON error before the request is sent.\n- GetToken and ExecuteActionsEmail return an error instead of panicking when\n  ClientID (with a secret) or UserID is missing.\n- Cert and serverinfo fetches made while holding a lock time out after 10s.\n- A failed cert refresh keeps using the known keys for another interval.\n- GetPolicies always sends the type as query parameter; the Keycloak < 20\n  branch, compareVersions and golang.org/x/mod are gone, so no serverinfo call\n  is needed anymore.\n- Count functions return the *APIError unwrapped and 0 on error.\n- SendVerifyEmail and SetPassword take realm before userID like all other\n  methods; SendVerifyEmail no longer panics on an empty params slice.\n- 30 more methods use doRequest/doRequestPtr instead of copied request code.\n- Removed PStringSlice and NilOrEmptySlice.\n\n* Fix resource listing and signed JWT audience; drop String methods and dead types\n\n- GetResourcesClient fetches all resources in one request with deep=true. It\n  failed with a JSON error when Deep was set and silently dropped resources\n  whose single fetch failed. GetResourceParams.Deep is removed.\n- LoginClientSignedJWT uses the issuer published by Keycloak as audience, so it\n  works when the base URL differs from the public hostname.\n- Removed the String() methods of all models: they printed passwords, client\n  secrets and tokens in plain text. The README shows json.MarshalIndent instead.\n- Removed unused types AuthorizationParameters, AuthorizationResponse,\n  UserGroup, Attributes and Access.\n- UpdateUser, UpdateClientScope, UpdateComponent, UpdateIdentityProviderMapper\n  and UpdateClientScopeProtocolMapper require an ID like the other updates.\n- New doNoResult and doCreate helpers replace 128 copied request blocks;\n  getRequestingParty is generic and GetToken uses doRequestPtr.\n- GetPermissions sends the type only as query parameter.\n\n* Read service account user via serviceAccountUserId\n\nKeycloak 27 removed GET /clients/{id}/service-account-user and exposes\nserviceAccountUserId on the client representation instead. Load the user\nvia that ID and fall back to the legacy endpoint for Keycloak 26.\n\n* Add token validation and PKCE; share cert fetches; document all functions\n\n- ValidateAccessToken / ValidateAccessTokenCustomClaims check typ, aud and azp\n  on top of the signature, with optional clock skew leeway\n- PKCE: TokenOptions.CodeVerifier, NewPKCE and PKCEChallenge helpers\n- Cert fetches are shared per realm and callers return when their context ends\n- Default request timeout of 30s\n- Slices and maps use omitzero, so empty lists are sent and can be cleared\n- FormData no longer modifies the receiver\n- Signed JWT login defaults exp to 30s when none is given\n- Typed godocs for all functions, fixed wrong comments and error messages\n- CI: pin benchmark action to a SHA, drop oldstable (Go 1.26 required)\n\n* Move module to v15, rewrite README, fix examples\n\n- Module path is github.com/Nerzal/gocloak/v15\n- README covers pointer handling, errors, token validation, PKCE,\n  configuration, TLS, tracing, mocking and testing; drops the outdated\n  docker run instructions and the debug-logging TLS example\n- Examples compile against the current API again\n\n* Require exp in token validation, unescape created IDs, fix flow update\n\n- ValidateAccessToken rejects tokens without exp (jwt.WithExpirationRequired)\n- getID unescapes the Location segment, so role and realm names with spaces\n  returned by Create* work with the other functions again\n- GetOrganizationGroupByPath escapes each group name like GetGroupByPath\n  instead of sending \"/\" as %2F, which proxies may reject\n- UpdateAuthenticationFlow returns only an error: Keycloak answers 204,\n  so the returned flow was always nil\n- GetCerts documents the result as read-only, GetServerVersion documents\n  that a shared request uses the starting caller's token\n- jwx tests for DecodePublicKey, DecodeAccessTokenWithKey (key confusion,\n  alg none, alg pinning, leeway) and the ECDSA error paths\n\n* Return non-nil results from all getters, add v14 upgrade notes\n\n- Remaining doRequest[*T] getters use doRequestPtr, so an empty 2xx\n  response no longer yields a nil result with a nil error\n- README lists breaking changes: path escaping (do not pre-escape IDs),\n  UpdateAuthenticationFlow signature, exp required in ValidateAccessToken\n\n* Respect the admin path prefix in GetServerInfo\n\nserverinfo was always requested at /admin/serverinfo, so clients using\nSetLegacyWildFlySupport (or a custom admin path) could not read the\nserver version.\n\n* Share serverinfo requests only per token, return a copy from GetCerts\n\n- GetServerVersion joins a running request only when the token matches,\n  so one caller's expired token no longer fails concurrent callers\n- GetCerts returns a copy of the cached keys, so callers modifying the\n  result cannot change the cache\n\n---------\n\nCo-authored-by: rmocanu001 <rmocanu001@gmail.com>",
          "timestamp": "2026-11-20T19:08:55+01:00",
          "tree_id": "7cfc3f82289a4abc8abc62e496e956f527c666ab",
          "url": "https://github.com/Nerzal/gocloak/commit/063b73ed3ba8bea3794a3028753192859f703cad"
        },
        "date": 1795198305069,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 37039804,
            "unit": "ns/op\t   90374 B/op\t     173 allocs/op",
            "extra": "31 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 37039804,
            "unit": "ns/op",
            "extra": "31 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 90374,
            "unit": "B/op",
            "extra": "31 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 173,
            "unit": "allocs/op",
            "extra": "31 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 34422856,
            "unit": "ns/op\t   93269 B/op\t     173 allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 34422856,
            "unit": "ns/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 93269,
            "unit": "B/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 173,
            "unit": "allocs/op",
            "extra": "34 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2031139,
            "unit": "ns/op\t   39702 B/op\t     118 allocs/op",
            "extra": "618 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2031139,
            "unit": "ns/op",
            "extra": "618 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39702,
            "unit": "B/op",
            "extra": "618 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "618 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1909356,
            "unit": "ns/op\t   37705 B/op\t     118 allocs/op",
            "extra": "646 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1909356,
            "unit": "ns/op",
            "extra": "646 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37705,
            "unit": "B/op",
            "extra": "646 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 118,
            "unit": "allocs/op",
            "extra": "646 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1829659,
            "unit": "ns/op\t   40217 B/op\t     127 allocs/op",
            "extra": "585 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1829659,
            "unit": "ns/op",
            "extra": "585 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 40217,
            "unit": "B/op",
            "extra": "585 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "585 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1831854,
            "unit": "ns/op\t   41880 B/op\t     128 allocs/op",
            "extra": "639 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1831854,
            "unit": "ns/op",
            "extra": "639 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 41880,
            "unit": "B/op",
            "extra": "639 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "639 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1578569,
            "unit": "ns/op\t   40139 B/op\t     127 allocs/op",
            "extra": "746 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1578569,
            "unit": "ns/op",
            "extra": "746 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 40139,
            "unit": "B/op",
            "extra": "746 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "746 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1577351,
            "unit": "ns/op\t   42475 B/op\t     128 allocs/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1577351,
            "unit": "ns/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 42475,
            "unit": "B/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "784 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1826972,
            "unit": "ns/op\t   39779 B/op\t     129 allocs/op",
            "extra": "559 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1826972,
            "unit": "ns/op",
            "extra": "559 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39779,
            "unit": "B/op",
            "extra": "559 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "559 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1811455,
            "unit": "ns/op\t   39679 B/op\t     129 allocs/op",
            "extra": "589 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1811455,
            "unit": "ns/op",
            "extra": "589 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 39679,
            "unit": "B/op",
            "extra": "589 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "589 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1472243,
            "unit": "ns/op\t   40830 B/op\t     126 allocs/op",
            "extra": "813 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1472243,
            "unit": "ns/op",
            "extra": "813 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40830,
            "unit": "B/op",
            "extra": "813 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 126,
            "unit": "allocs/op",
            "extra": "813 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1439675,
            "unit": "ns/op\t   40913 B/op\t     126 allocs/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1439675,
            "unit": "ns/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40913,
            "unit": "B/op",
            "extra": "843 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 126,
            "unit": "allocs/op",
            "extra": "843 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b5fa2429fc7809c2ffae21e84a667b5d29d3a98",
          "message": "Update README.md\n\nGo report card has been officially discontinued after 10 years :(",
          "timestamp": "2026-11-21T01:36:13+01:00",
          "tree_id": "e71cb8a073fc5a802a30a67bc794f5e57408043d",
          "url": "https://github.com/Nerzal/gocloak/commit/6b5fa2429fc7809c2ffae21e84a667b5d29d3a98"
        },
        "date": 1795221551747,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 24111642,
            "unit": "ns/op\t   77485 B/op\t     162 allocs/op",
            "extra": "49 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 24111642,
            "unit": "ns/op",
            "extra": "49 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 77485,
            "unit": "B/op",
            "extra": "49 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 162,
            "unit": "allocs/op",
            "extra": "49 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 21584267,
            "unit": "ns/op\t   89063 B/op\t     164 allocs/op",
            "extra": "55 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 21584267,
            "unit": "ns/op",
            "extra": "55 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 89063,
            "unit": "B/op",
            "extra": "55 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "55 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1262240,
            "unit": "ns/op\t   38687 B/op\t     119 allocs/op",
            "extra": "812 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1262240,
            "unit": "ns/op",
            "extra": "812 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38687,
            "unit": "B/op",
            "extra": "812 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "812 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1271000,
            "unit": "ns/op\t   39271 B/op\t     119 allocs/op",
            "extra": "944 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1271000,
            "unit": "ns/op",
            "extra": "944 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39271,
            "unit": "B/op",
            "extra": "944 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "944 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1249786,
            "unit": "ns/op\t   42119 B/op\t     129 allocs/op",
            "extra": "982 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1249786,
            "unit": "ns/op",
            "extra": "982 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42119,
            "unit": "B/op",
            "extra": "982 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "982 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1050176,
            "unit": "ns/op\t   40995 B/op\t     129 allocs/op",
            "extra": "1070 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1050176,
            "unit": "ns/op",
            "extra": "1070 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 40995,
            "unit": "B/op",
            "extra": "1070 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "1070 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 990409,
            "unit": "ns/op\t   41783 B/op\t     128 allocs/op",
            "extra": "1171 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 990409,
            "unit": "ns/op",
            "extra": "1171 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 41783,
            "unit": "B/op",
            "extra": "1171 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "1171 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 884890,
            "unit": "ns/op\t   41336 B/op\t     129 allocs/op",
            "extra": "1374 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 884890,
            "unit": "ns/op",
            "extra": "1374 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 41336,
            "unit": "B/op",
            "extra": "1374 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "1374 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 928872,
            "unit": "ns/op\t   40586 B/op\t     131 allocs/op",
            "extra": "1180 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 928872,
            "unit": "ns/op",
            "extra": "1180 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40586,
            "unit": "B/op",
            "extra": "1180 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "1180 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 905619,
            "unit": "ns/op\t   40671 B/op\t     132 allocs/op",
            "extra": "1226 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 905619,
            "unit": "ns/op",
            "extra": "1226 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40671,
            "unit": "B/op",
            "extra": "1226 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 132,
            "unit": "allocs/op",
            "extra": "1226 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 838569,
            "unit": "ns/op\t   39824 B/op\t     127 allocs/op",
            "extra": "1437 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 838569,
            "unit": "ns/op",
            "extra": "1437 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 39824,
            "unit": "B/op",
            "extra": "1437 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1437 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 809827,
            "unit": "ns/op\t   40548 B/op\t     127 allocs/op",
            "extra": "1482 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 809827,
            "unit": "ns/op",
            "extra": "1482 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40548,
            "unit": "B/op",
            "extra": "1482 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1482 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a0601245d38f96b2b8e2adbd730f98e990f3162",
          "message": "v15.1.0: require Go 1.27, reuse connections, opt-in direct body read (#543)\n\n* Require Go 1.27, keep 100 idle connections, add SetDirectBodyRead\n\n- go.mod requires Go 1.27. encoding/json runs on the v2 engine there:\n  decoding Keycloak responses is 28-70 % faster and allocates 40 % less.\n- NewClient keeps 100 idle connections per host. resty's default of\n  GOMAXPROCS+1 is 2 in a container limited to 1 CPU, so concurrent\n  requests opened a new connection and TLS handshake each time\n  (16 concurrent callers over TLS: -57 % time, -98 % new connections).\n- SetDirectBodyRead() lets gocloak read response bodies itself into a\n  buffer sized from Content-Length, with the same body limit, gzip\n  handling and error decoding as resty (GetUsers(1000): -39 % bytes).\n  Opt-in, because resty then skips OnAfterResponse hooks and SetDebug\n  body logging for these calls.\n- benchmarks/ module with offline and live benchmarks, an interleaved\n  A/B runner (ab.sh), pprof profiling and the results in PERFORMANCE.md.\n- README: performance section; tests use Go 1.27 embedded field literals.\n\n* Test readBody limits and error paths and direct read transport errors\n\n* Document why gocloak does not call encoding/json/v2 directly\n\n* Link gocloak-mcp and gocloak-auth-proxy in the README\n\n* Drop gocloak-echo link and read-only wording for gocloak-mcp",
          "timestamp": "2026-11-21T14:13:01+01:00",
          "tree_id": "2459fc415670b4eec07d42502e67a95b421d933a",
          "url": "https://github.com/Nerzal/gocloak/commit/5a0601245d38f96b2b8e2adbd730f98e990f3162"
        },
        "date": 1795266950665,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 26650692,
            "unit": "ns/op\t   83310 B/op\t     163 allocs/op",
            "extra": "38 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 26650692,
            "unit": "ns/op",
            "extra": "38 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 83310,
            "unit": "B/op",
            "extra": "38 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 163,
            "unit": "allocs/op",
            "extra": "38 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 26992004,
            "unit": "ns/op\t   79756 B/op\t     164 allocs/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 26992004,
            "unit": "ns/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 79756,
            "unit": "B/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1715491,
            "unit": "ns/op\t   39033 B/op\t     119 allocs/op",
            "extra": "712 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1715491,
            "unit": "ns/op",
            "extra": "712 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39033,
            "unit": "B/op",
            "extra": "712 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "712 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1387375,
            "unit": "ns/op\t   38584 B/op\t     119 allocs/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1387375,
            "unit": "ns/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38584,
            "unit": "B/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "780 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1378643,
            "unit": "ns/op\t   42380 B/op\t     129 allocs/op",
            "extra": "754 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1378643,
            "unit": "ns/op",
            "extra": "754 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42380,
            "unit": "B/op",
            "extra": "754 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "754 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1205597,
            "unit": "ns/op\t   42143 B/op\t     129 allocs/op",
            "extra": "996 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1205597,
            "unit": "ns/op",
            "extra": "996 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42143,
            "unit": "B/op",
            "extra": "996 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "996 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1181985,
            "unit": "ns/op\t   42879 B/op\t     129 allocs/op",
            "extra": "963 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1181985,
            "unit": "ns/op",
            "extra": "963 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 42879,
            "unit": "B/op",
            "extra": "963 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "963 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1008859,
            "unit": "ns/op\t   41689 B/op\t     128 allocs/op",
            "extra": "1214 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1008859,
            "unit": "ns/op",
            "extra": "1214 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 41689,
            "unit": "B/op",
            "extra": "1214 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "1214 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1197248,
            "unit": "ns/op\t   40820 B/op\t     130 allocs/op",
            "extra": "967 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1197248,
            "unit": "ns/op",
            "extra": "967 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40820,
            "unit": "B/op",
            "extra": "967 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "967 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1126439,
            "unit": "ns/op\t   40551 B/op\t     130 allocs/op",
            "extra": "1122 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1126439,
            "unit": "ns/op",
            "extra": "1122 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40551,
            "unit": "B/op",
            "extra": "1122 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "1122 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 964243,
            "unit": "ns/op\t   41778 B/op\t     127 allocs/op",
            "extra": "1209 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 964243,
            "unit": "ns/op",
            "extra": "1209 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 41778,
            "unit": "B/op",
            "extra": "1209 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1209 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 940815,
            "unit": "ns/op\t   40660 B/op\t     128 allocs/op",
            "extra": "1272 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 940815,
            "unit": "ns/op",
            "extra": "1272 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40660,
            "unit": "B/op",
            "extra": "1272 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "1272 times\n2 procs"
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
          "id": "24b548523b17e218664a8012499b073f22aa2356",
          "message": "Bump go.opentelemetry.io/otel/trace from 1.47.0 to 1.48.0 (#549)\n\nBumps [go.opentelemetry.io/otel/trace](https://github.com/open-telemetry/opentelemetry-go) from 1.47.0 to 1.48.0.\n- [Release notes](https://github.com/open-telemetry/opentelemetry-go/releases)\n- [Changelog](https://github.com/open-telemetry/opentelemetry-go/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/open-telemetry/opentelemetry-go/compare/v1.47.0...v1.48.0)\n\n---\nupdated-dependencies:\n- dependency-name: go.opentelemetry.io/otel/trace\n  dependency-version: 1.48.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T11:20:04+01:00",
          "tree_id": "720c091d6538f10c3e9a5c192574c9996bc3cd76",
          "url": "https://github.com/Nerzal/gocloak/commit/24b548523b17e218664a8012499b073f22aa2356"
        },
        "date": 1798539783368,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 33581926,
            "unit": "ns/op\t   76787 B/op\t     163 allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 33581926,
            "unit": "ns/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 76787,
            "unit": "B/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 163,
            "unit": "allocs/op",
            "extra": "30 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 30249468,
            "unit": "ns/op\t   89812 B/op\t     164 allocs/op",
            "extra": "38 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 30249468,
            "unit": "ns/op",
            "extra": "38 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 89812,
            "unit": "B/op",
            "extra": "38 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "38 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2004627,
            "unit": "ns/op\t   38750 B/op\t     119 allocs/op",
            "extra": "566 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2004627,
            "unit": "ns/op",
            "extra": "566 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38750,
            "unit": "B/op",
            "extra": "566 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "566 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1623946,
            "unit": "ns/op\t   41419 B/op\t     119 allocs/op",
            "extra": "673 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1623946,
            "unit": "ns/op",
            "extra": "673 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 41419,
            "unit": "B/op",
            "extra": "673 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "673 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1791474,
            "unit": "ns/op\t   40875 B/op\t     129 allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1791474,
            "unit": "ns/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 40875,
            "unit": "B/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "613 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1601744,
            "unit": "ns/op\t   42758 B/op\t     129 allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1601744,
            "unit": "ns/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42758,
            "unit": "B/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "718 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1604489,
            "unit": "ns/op\t   39836 B/op\t     128 allocs/op",
            "extra": "728 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1604489,
            "unit": "ns/op",
            "extra": "728 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 39836,
            "unit": "B/op",
            "extra": "728 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "728 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1523947,
            "unit": "ns/op\t   42544 B/op\t     129 allocs/op",
            "extra": "715 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1523947,
            "unit": "ns/op",
            "extra": "715 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 42544,
            "unit": "B/op",
            "extra": "715 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "715 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1758461,
            "unit": "ns/op\t   40947 B/op\t     130 allocs/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1758461,
            "unit": "ns/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40947,
            "unit": "B/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "684 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1771212,
            "unit": "ns/op\t   40354 B/op\t     130 allocs/op",
            "extra": "702 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1771212,
            "unit": "ns/op",
            "extra": "702 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40354,
            "unit": "B/op",
            "extra": "702 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "702 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1364773,
            "unit": "ns/op\t   42306 B/op\t     127 allocs/op",
            "extra": "862 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1364773,
            "unit": "ns/op",
            "extra": "862 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 42306,
            "unit": "B/op",
            "extra": "862 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "862 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1267781,
            "unit": "ns/op\t   42011 B/op\t     127 allocs/op",
            "extra": "834 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1267781,
            "unit": "ns/op",
            "extra": "834 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 42011,
            "unit": "B/op",
            "extra": "834 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "834 times\n2 procs"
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
          "id": "24efe81788689de2dedfe5ed26733d79283b2182",
          "message": "Bump golang.org/x/crypto from 0.59.0 to 0.62.0 (#553)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.59.0 to 0.62.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.59.0...v0.62.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.62.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T11:25:12+01:00",
          "tree_id": "5c09968d6e9d781e9e464db73e355460c994be2f",
          "url": "https://github.com/Nerzal/gocloak/commit/24efe81788689de2dedfe5ed26733d79283b2182"
        },
        "date": 1798540098875,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 27001886,
            "unit": "ns/op\t   84428 B/op\t     164 allocs/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 27001886,
            "unit": "ns/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 84428,
            "unit": "B/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 28049784,
            "unit": "ns/op\t   91650 B/op\t     162 allocs/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 28049784,
            "unit": "ns/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 91650,
            "unit": "B/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 162,
            "unit": "allocs/op",
            "extra": "43 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1795963,
            "unit": "ns/op\t   37359 B/op\t     119 allocs/op",
            "extra": "745 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1795963,
            "unit": "ns/op",
            "extra": "745 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 37359,
            "unit": "B/op",
            "extra": "745 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "745 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1395912,
            "unit": "ns/op\t   36499 B/op\t     119 allocs/op",
            "extra": "858 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1395912,
            "unit": "ns/op",
            "extra": "858 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 36499,
            "unit": "B/op",
            "extra": "858 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "858 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1316992,
            "unit": "ns/op\t   42584 B/op\t     129 allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1316992,
            "unit": "ns/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42584,
            "unit": "B/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1289708,
            "unit": "ns/op\t   41971 B/op\t     129 allocs/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1289708,
            "unit": "ns/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 41971,
            "unit": "B/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "914 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1212814,
            "unit": "ns/op\t   41011 B/op\t     128 allocs/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1212814,
            "unit": "ns/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 41011,
            "unit": "B/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "892 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1111424,
            "unit": "ns/op\t   43280 B/op\t     129 allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1111424,
            "unit": "ns/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 43280,
            "unit": "B/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "1156 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1276948,
            "unit": "ns/op\t   40965 B/op\t     131 allocs/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1276948,
            "unit": "ns/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40965,
            "unit": "B/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "843 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1219983,
            "unit": "ns/op\t   40400 B/op\t     130 allocs/op",
            "extra": "1012 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1219983,
            "unit": "ns/op",
            "extra": "1012 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40400,
            "unit": "B/op",
            "extra": "1012 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "1012 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 976906,
            "unit": "ns/op\t   41081 B/op\t     127 allocs/op",
            "extra": "1162 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 976906,
            "unit": "ns/op",
            "extra": "1162 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 41081,
            "unit": "B/op",
            "extra": "1162 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1162 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1027436,
            "unit": "ns/op\t   40940 B/op\t     127 allocs/op",
            "extra": "1201 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1027436,
            "unit": "ns/op",
            "extra": "1201 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40940,
            "unit": "B/op",
            "extra": "1201 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1201 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10a3796438e939cab683c00b8b917f51251e3ae7",
          "message": "Update Keycloak to 26.8.4, golangci-lint to 2.16.0 and benchmark dependencies (#557)",
          "timestamp": "2026-12-29T11:36:51+01:00",
          "tree_id": "c7ba5f7c06926893f32f1ec0b19343ffda254b6c",
          "url": "https://github.com/Nerzal/gocloak/commit/10a3796438e939cab683c00b8b917f51251e3ae7"
        },
        "date": 1798540788666,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 32836007,
            "unit": "ns/op\t   87356 B/op\t     164 allocs/op",
            "extra": "32 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 32836007,
            "unit": "ns/op",
            "extra": "32 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 87356,
            "unit": "B/op",
            "extra": "32 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "32 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 32795671,
            "unit": "ns/op\t   92182 B/op\t     166 allocs/op",
            "extra": "37 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 32795671,
            "unit": "ns/op",
            "extra": "37 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 92182,
            "unit": "B/op",
            "extra": "37 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "37 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 2108360,
            "unit": "ns/op\t   38005 B/op\t     119 allocs/op",
            "extra": "600 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 2108360,
            "unit": "ns/op",
            "extra": "600 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38005,
            "unit": "B/op",
            "extra": "600 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "600 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1993245,
            "unit": "ns/op\t   40118 B/op\t     119 allocs/op",
            "extra": "531 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1993245,
            "unit": "ns/op",
            "extra": "531 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 40118,
            "unit": "B/op",
            "extra": "531 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "531 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1947475,
            "unit": "ns/op\t   42920 B/op\t     128 allocs/op",
            "extra": "565 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1947475,
            "unit": "ns/op",
            "extra": "565 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 42920,
            "unit": "B/op",
            "extra": "565 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "565 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1745225,
            "unit": "ns/op\t   43240 B/op\t     129 allocs/op",
            "extra": "691 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1745225,
            "unit": "ns/op",
            "extra": "691 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 43240,
            "unit": "B/op",
            "extra": "691 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "691 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1817023,
            "unit": "ns/op\t   42650 B/op\t     128 allocs/op",
            "extra": "608 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1817023,
            "unit": "ns/op",
            "extra": "608 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 42650,
            "unit": "B/op",
            "extra": "608 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "608 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1912204,
            "unit": "ns/op\t   43269 B/op\t     128 allocs/op",
            "extra": "633 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1912204,
            "unit": "ns/op",
            "extra": "633 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 43269,
            "unit": "B/op",
            "extra": "633 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "633 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 2285536,
            "unit": "ns/op\t   41147 B/op\t     131 allocs/op",
            "extra": "502 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 2285536,
            "unit": "ns/op",
            "extra": "502 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 41147,
            "unit": "B/op",
            "extra": "502 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "502 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1917509,
            "unit": "ns/op\t   40734 B/op\t     130 allocs/op",
            "extra": "688 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1917509,
            "unit": "ns/op",
            "extra": "688 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40734,
            "unit": "B/op",
            "extra": "688 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "688 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1371321,
            "unit": "ns/op\t   40536 B/op\t     127 allocs/op",
            "extra": "825 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1371321,
            "unit": "ns/op",
            "extra": "825 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40536,
            "unit": "B/op",
            "extra": "825 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "825 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 1308405,
            "unit": "ns/op\t   40403 B/op\t     127 allocs/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 1308405,
            "unit": "ns/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40403,
            "unit": "B/op",
            "extra": "849 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "849 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tobias.theel@noobygames.de",
            "name": "Nerzal",
            "username": "Nerzal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52750df8a812450b8a156e6351674c8768ec5a9a",
          "message": "Merge pull request #558 from Nerzal/chore/deprecate-keycloak-27-removals\n\nDeprecate functions whose endpoints Keycloak 27 removes",
          "timestamp": "2026-12-30T14:03:09+01:00",
          "tree_id": "851330165918be418404e1ce2fb3bf98e47a3a27",
          "url": "https://github.com/Nerzal/gocloak/commit/52750df8a812450b8a156e6351674c8768ec5a9a"
        },
        "date": 1798635978494,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLogin",
            "value": 27161397,
            "unit": "ns/op\t   82687 B/op\t     162 allocs/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 27161397,
            "unit": "ns/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 82687,
            "unit": "B/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 162,
            "unit": "allocs/op",
            "extra": "44 times"
          },
          {
            "name": "BenchmarkLogin",
            "value": 23311069,
            "unit": "ns/op\t   82964 B/op\t     163 allocs/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - ns/op",
            "value": 23311069,
            "unit": "ns/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - B/op",
            "value": 82964,
            "unit": "B/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkLogin - allocs/op",
            "value": 163,
            "unit": "allocs/op",
            "extra": "44 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1946682,
            "unit": "ns/op\t   38330 B/op\t     119 allocs/op",
            "extra": "711 times"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1946682,
            "unit": "ns/op",
            "extra": "711 times"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 38330,
            "unit": "B/op",
            "extra": "711 times"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "711 times"
          },
          {
            "name": "BenchmarkGetGroups",
            "value": 1594180,
            "unit": "ns/op\t   39767 B/op\t     119 allocs/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - ns/op",
            "value": 1594180,
            "unit": "ns/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - B/op",
            "value": 39767,
            "unit": "B/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroups - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "746 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1503283,
            "unit": "ns/op\t   41242 B/op\t     129 allocs/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1503283,
            "unit": "ns/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 41242,
            "unit": "B/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "729 times"
          },
          {
            "name": "BenchmarkGetGroupsFull",
            "value": 1674076,
            "unit": "ns/op\t   41310 B/op\t     129 allocs/op",
            "extra": "686 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - ns/op",
            "value": 1674076,
            "unit": "ns/op",
            "extra": "686 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - B/op",
            "value": 41310,
            "unit": "B/op",
            "extra": "686 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsFull - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "686 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1333691,
            "unit": "ns/op\t   43340 B/op\t     128 allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1333691,
            "unit": "ns/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 43340,
            "unit": "B/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 128,
            "unit": "allocs/op",
            "extra": "908 times"
          },
          {
            "name": "BenchmarkGetGroupsBrief",
            "value": 1140780,
            "unit": "ns/op\t   42234 B/op\t     129 allocs/op",
            "extra": "1017 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - ns/op",
            "value": 1140780,
            "unit": "ns/op",
            "extra": "1017 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - B/op",
            "value": 42234,
            "unit": "B/op",
            "extra": "1017 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupsBrief - allocs/op",
            "value": 129,
            "unit": "allocs/op",
            "extra": "1017 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1105296,
            "unit": "ns/op\t   40210 B/op\t     131 allocs/op",
            "extra": "984 times"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1105296,
            "unit": "ns/op",
            "extra": "984 times"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 40210,
            "unit": "B/op",
            "extra": "984 times"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "984 times"
          },
          {
            "name": "BenchmarkGetGroup",
            "value": 1018488,
            "unit": "ns/op\t   41058 B/op\t     130 allocs/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - ns/op",
            "value": 1018488,
            "unit": "ns/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - B/op",
            "value": 41058,
            "unit": "B/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroup - allocs/op",
            "value": 130,
            "unit": "allocs/op",
            "extra": "1154 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 879150,
            "unit": "ns/op\t   40022 B/op\t     127 allocs/op",
            "extra": "1292 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 879150,
            "unit": "ns/op",
            "extra": "1292 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 40022,
            "unit": "B/op",
            "extra": "1292 times"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1292 times"
          },
          {
            "name": "BenchmarkGetGroupByPath",
            "value": 856644,
            "unit": "ns/op\t   39850 B/op\t     127 allocs/op",
            "extra": "1315 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - ns/op",
            "value": 856644,
            "unit": "ns/op",
            "extra": "1315 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - B/op",
            "value": 39850,
            "unit": "B/op",
            "extra": "1315 times\n2 procs"
          },
          {
            "name": "BenchmarkGetGroupByPath - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "1315 times\n2 procs"
          }
        ]
      }
    ]
  }
}