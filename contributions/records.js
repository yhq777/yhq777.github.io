// Curated public GitHub snapshot. Source links are included for each record.
const records = {
  "updatedAt": "2026-12-14T09:08:57Z",
  "items": [
    {
      "id": "t3code",
      "repo": "pingdotgg/t3code",
      "pr": {
        "number": 54378,
        "url": "https://github.com/pingdotgg/t3code/pull/54378",
        "state": "MERGED",
        "isDraft": false,
        "createdAt": "2026-12-12T14:48:14Z",
        "mergedAt": "2026-12-12T15:46:17Z",
        "closedAt": "2026-12-12T15:46:17Z"
      },
      "issue": null,
      "commits": [
        {
          "sha": "4a1de2fa369c497eb5e4340609bc59eff9eee142",
          "url": "https://github.com/pingdotgg/t3code/commit/4a1de2fa369c497eb5e4340609bc59eff9eee142",
          "isMerge": false
        },
        {
          "sha": "6b1d4d3f5b46c5447798cfc738f2afaf4fb0c078",
          "url": "https://github.com/pingdotgg/t3code/commit/6b1d4d3f5b46c5447798cfc738f2afaf4fb0c078",
          "isMerge": false
        }
      ],
      "merge": {
        "sha": "bb6bb516b6c152d0f6709024e5457e7b7d4576b5",
        "url": "https://github.com/pingdotgg/t3code/commit/bb6bb516b6c152d0f6709024e5457e7b7d4576b5"
      },
      "checks": "SUCCESS",
      "reviewDecision": null,
      "mergeable": null,
      "adopted": null,
      "zh": {
        "title": "让历史会话回到正确的 Git 仓库",
        "problem": "导入会话时，Git 配置中一个已经清空的远程地址仍可能生效，两个项目因此被归到同一仓库。",
        "solution": "按配置顺序记录每个远程的首个 URL。空值清空已有地址，引号包住的单个空格则保留原地址。读完再选 origin 或其他可用远程。",
        "proof": "对照 Git 2.50.1 检验 270 种配置，结果全部一致。19 项定向测试通过，项目成员也对比了四个仓库的导入界面。",
        "caveat": "修改只涉及导入时的 URL 选择，不改写用户的 Git 配置。"
      },
      "en": {
        "title": "Import sessions into the right Git repository",
        "problem": "A cleared remote URL could still determine project identity and group unrelated sessions together.",
        "solution": "Track the first URL per remote in config order. Clear that entry for an empty value and keep it for a quoted space. Prefer origin after processing all sections.",
        "proof": "Matched Git 2.50.1 on all 270 configurations and passed 19 focused tests. A project member compared the import UI across four repositories.",
        "caveat": "The change only selects URLs during import. It leaves Git configuration untouched."
      }
    },
    {
      "id": "orca",
      "repo": "stablyai/orca",
      "pr": {
        "number": 65625,
        "url": "https://github.com/stablyai/orca/pull/65625",
        "state": "MERGED",
        "isDraft": false,
        "createdAt": "2026-12-12T14:48:22Z",
        "mergedAt": "2026-12-12T17:49:58Z",
        "closedAt": "2026-12-12T17:49:58Z"
      },
      "issue": {
        "number": 65604,
        "url": "https://github.com/stablyai/orca/issues/65604",
        "state": "CLOSED",
        "own": false
      },
      "commits": [
        {
          "sha": "d1449482310584915d441db41ec363fc87a0881a",
          "url": "https://github.com/stablyai/orca/commit/d1449482310584915d441db41ec363fc87a0881a",
          "isMerge": false
        }
      ],
      "merge": {
        "sha": "4e829859817473aecbfdf94d40bead544315ae1c",
        "url": "https://github.com/stablyai/orca/commit/4e829859817473aecbfdf94d40bead544315ae1c"
      },
      "checks": "SUCCESS",
      "reviewDecision": null,
      "mergeable": null,
      "adopted": null,
      "zh": {
        "title": "缺少跟踪分支时也能打开 PR 工作区",
        "problem": "即使 PR 的提交能拉取，本地也未必有对应的远程跟踪引用。设置上游失败会中断工作区创建。",
        "solution": "保留明确的推送目标。合入版本先设置上游，失败后再检查同一仓库的精确引用，确认缺失才放行。分叉仓库仍保留原错误。",
        "proof": "用真实 Git 仓库复现退出码 128。初版补丁通过 8 项仓库测试和 3 项本地集成检查，回归用例覆盖引用缺失和恢复两种情况。",
        "caveat": "最终合入时调整了检查顺序。未在本机重测合入版的 Electron 和远程 SSH 流程。"
      },
      "en": {
        "title": "Open PR worktrees without a local tracking ref",
        "problem": "Git can fetch the PR head even when the remote-tracking ref is missing. Setting the upstream then aborts worktree creation.",
        "solution": "Keep the explicit push target. The merged code tries to set the upstream first, then tolerates a failure only after confirming that a same-repository tracking ref is absent. Fork errors still propagate.",
        "proof": "Reproduced Git exit 128 in a real repository. The initial patch passed eight project tests and three local integration checks. The regression covers both missing and restored refs.",
        "caveat": "The merged version changed the order of checks. I did not retest Electron or remote SSH locally on that version."
      }
    },
    {
      "id": "pyducklake",
      "repo": "jghoman/pyducklake",
      "pr": {
        "number": 132,
        "url": "https://github.com/jghoman/pyducklake/pull/132",
        "state": "MERGED",
        "isDraft": false,
        "createdAt": "2026-12-12T17:00:01Z",
        "mergedAt": "2026-12-14T00:34:46Z",
        "closedAt": "2026-12-14T00:34:46Z"
      },
      "issue": {
        "number": 119,
        "url": "https://github.com/jghoman/pyducklake/issues/119",
        "state": "CLOSED",
        "own": false
      },
      "commits": [
        {
          "sha": "86faff3f34c9c1fc57fa603471bee8c4f2e1f475",
          "url": "https://github.com/jghoman/pyducklake/commit/86faff3f34c9c1fc57fa603471bee8c4f2e1f475",
          "isMerge": false
        }
      ],
      "merge": {
        "sha": "21abe87793975c3442d1e1c354f80fd2a3959a02",
        "url": "https://github.com/jghoman/pyducklake/commit/21abe87793975c3442d1e1c354f80fd2a3959a02"
      },
      "checks": "SUCCESS",
      "reviewDecision": "APPROVED",
      "mergeable": null,
      "adopted": null,
      "zh": {
        "title": "保留 DuckDB 嵌套字段名里的标点",
        "problem": "读取 STRUCT 时，解析器把带引号字段名里的逗号或空格当成分隔符，导致表结构读错或无法加载。",
        "solution": "拆字段和分离类型时使用同一套扫描规则，略过引号内的分隔符与括号，还原转义双引号，并保留多词类型。",
        "proof": "两个解析器测试类从 7 项失败变为 28 项全部通过。用 DuckDB 内存库读取 12 张表，字段名和类型均符合预期。",
        "caveat": "本地验证使用 DuckDB 的目录信息，未加载 DuckLake 扩展。"
      },
      "en": {
        "title": "Preserve punctuation in nested DuckDB field names",
        "problem": "A comma or space in a quoted STRUCT field name could corrupt the schema or prevent the table from loading.",
        "solution": "Use one quote-aware scan for both field and type boundaries. Ignore punctuation inside identifiers, unescape doubled quotes and preserve multiword types.",
        "proof": "Seven failures became 28 passing tests across two parser classes. All 12 in-memory DuckDB tables returned the expected field names and types.",
        "caveat": "The local checks used DuckDB’s catalog without loading the DuckLake extension."
      }
    },
    {
      "id": "webvtt-py",
      "repo": "glut23/webvtt-py",
      "pr": {
        "number": 268,
        "url": "https://github.com/glut23/webvtt-py/pull/268",
        "state": "MERGED",
        "isDraft": false,
        "createdAt": "2026-12-12T16:45:30Z",
        "mergedAt": "2026-12-13T13:31:49Z",
        "closedAt": "2026-12-13T13:31:49Z"
      },
      "issue": null,
      "commits": [
        {
          "sha": "37796debd3241d0b7c8ecdc794872b0111935a7c",
          "url": "https://github.com/glut23/webvtt-py/commit/37796debd3241d0b7c8ecdc794872b0111935a7c",
          "isMerge": false
        }
      ],
      "merge": {
        "sha": "e68c59ee876f2f433c5e5f87b908555e1da081f5",
        "url": "https://github.com/glut23/webvtt-py/commit/e68c59ee876f2f433c5e5f87b908555e1da081f5"
      },
      "checks": "SUCCESS",
      "reviewDecision": null,
      "mergeable": null,
      "adopted": null,
      "zh": {
        "title": "让转成 SRT 的字幕保留正确颜色",
        "problem": "WebVTT 转成 SRT 时，重复的类选择器被去重，原本应显示红色的警告字幕变成了蓝色。",
        "solution": "匹配标签时仍用不同类名的集合。计算 CSS 优先级时改用去重前的数量，让 .warning.warning 的优先级高于 c.warning。",
        "proof": "新增用例复现了蓝变红的修正。Python 3.12 下 965 项测试全部通过，分支覆盖率 100%。",
        "caveat": "此项只影响启用 keep_formatting 的 SRT 颜色导出。"
      },
      "en": {
        "title": "Keep the winning subtitle color in SRT exports",
        "problem": "Deduplicating repeated class selectors turned a red WebVTT warning blue when exporting to SRT.",
        "solution": "Keep distinct class names for matching but count every occurrence for CSS specificity. This ranks .warning.warning above c.warning.",
        "proof": "A regression test reproduced the color change. All 965 tests passed on Python 3.12 with 100% branch coverage.",
        "caveat": "This only affects SRT color export with keep_formatting enabled."
      }
    },
    {
      "id": "npm",
      "repo": "npm/cli",
      "pr": {
        "number": 10447,
        "url": "https://github.com/npm/cli/pull/10447",
        "state": "OPEN",
        "isDraft": false,
        "createdAt": "2026-12-12T16:01:17Z",
        "mergedAt": null,
        "closedAt": null
      },
      "issue": {
        "number": 10443,
        "url": "https://github.com/npm/cli/issues/10443",
        "state": "OPEN",
        "own": false
      },
      "commits": [
        {
          "sha": "f329c4b2226a9ccd9203b9169c405a20fbbe9ac1",
          "url": "https://github.com/npm/cli/commit/f329c4b2226a9ccd9203b9169c405a20fbbe9ac1",
          "isMerge": false
        }
      ],
      "merge": null,
      "checks": null,
      "reviewDecision": "REVIEW_REQUIRED",
      "mergeable": "MERGEABLE",
      "adopted": null,
      "zh": {
        "title": "让版本覆盖规则识别间接依赖的别名",
        "problem": "依赖树把 wrap-ansi 安装为 wrap-ansi-cjs 时，按原名指定的覆盖规则会漏掉这一份，版本仍停在 7.0.0。",
        "solution": "先按安装名匹配。若间接别名没有命中规则，再按目标包名与请求范围匹配，并在生成新版本描述时保留别名。",
        "proof": "全新安装、复用锁文件和 npm ci 都装入了 8.1.0。Arborist 的两个相关测试文件分别通过 60 项和 5 项。",
        "caveat": "改动只涉及依赖解析。Node.overridden 标记仍可能为 false，跨主版本的应用兼容性未验证。"
      },
      "en": {
        "title": "Apply version overrides to aliased transitive dependencies",
        "problem": "An override for wrap-ansi could miss a copy installed as wrap-ansi-cjs and leave it at 7.0.0.",
        "solution": "Match the install name first. If a transitive alias has no matching rule, try the target package and requested range, preserving the alias in the replacement spec.",
        "proof": "A clean install, a reinstall with an existing lockfile and npm ci all installed 8.1.0. The two relevant Arborist suites passed 60 and 5 tests.",
        "caveat": "This covers resolution. Node.overridden can still be false. Application compatibility across major versions was not tested."
      }
    },
    {
      "id": "d3",
      "repo": "d3/d3-dsv",
      "pr": {
        "number": 116,
        "url": "https://github.com/d3/d3-dsv/pull/116",
        "state": "OPEN",
        "isDraft": false,
        "createdAt": "2026-12-12T16:45:28Z",
        "mergedAt": null,
        "closedAt": null
      },
      "issue": null,
      "commits": [
        {
          "sha": "43fcdd137951fb220733d6d4c8e0fb25f6bc011e",
          "url": "https://github.com/d3/d3-dsv/commit/43fcdd137951fb220733d6d4c8e0fb25f6bc011e",
          "isMerge": false
        }
      ],
      "merge": null,
      "checks": null,
      "reviewDecision": null,
      "mergeable": "MERGEABLE",
      "adopted": null,
      "zh": {
        "title": "CSV 换个分隔符也要保住每一列",
        "problem": "csv2tsv 把表头当作对象的键。两列都叫 score 时，后一列会覆盖前一列，数字表头也可能被重新排序。",
        "solution": "让 dsv2dsv 通过 parseRows 和 formatRows 按位置逐行转换，保留重复表头、只有表头的文件和每一行原本的字段数。",
        "proof": "12 个命令行样例中，修复前仅 3 个符合预期，修复后全部通过。137 项 Vitest 测试和 lint 通过。",
        "caveat": "修改限于分隔符转换命令，保留对象接口和 JSON 转换命令的现有行为。"
      },
      "en": {
        "title": "Keep every column when changing CSV delimiters",
        "problem": "csv2tsv treated headers as object keys. The second score column overwrote the first, and numeric headers could change order.",
        "solution": "Use parseRows and formatRows to convert by position. Preserve duplicate columns, header-only inputs and each row’s original length.",
        "proof": "Passing CLI cases rose from 3 of 12 to all 12. All 137 Vitest tests and lint passed.",
        "caveat": "Only the delimiter conversion commands change. Object APIs and JSON converters keep their existing behavior."
      }
    },
    {
      "id": "fonttools",
      "repo": "fonttools/fonttools",
      "pr": {
        "number": 4528,
        "url": "https://github.com/fonttools/fonttools/pull/4528",
        "state": "OPEN",
        "isDraft": false,
        "createdAt": "2026-12-12T16:45:35Z",
        "mergedAt": null,
        "closedAt": null
      },
      "issue": {
        "number": 4527,
        "url": "https://github.com/fonttools/fonttools/issues/4527",
        "state": "OPEN",
        "own": true
      },
      "commits": [
        {
          "sha": "6f767412361f0cb21a199a89921ad8efa0c623f2",
          "url": "https://github.com/fonttools/fonttools/commit/6f767412361f0cb21a199a89921ad8efa0c623f2",
          "isMerge": false
        },
        {
          "sha": "65ca12d7c752f342918d924b98e0af56cfddd66e",
          "url": "https://github.com/fonttools/fonttools/commit/65ca12d7c752f342918d924b98e0af56cfddd66e",
          "isMerge": false
        }
      ],
      "merge": null,
      "checks": null,
      "reviewDecision": null,
      "mergeable": "MERGEABLE",
      "adopted": null,
      "zh": {
        "title": "去掉 SVG 定义区带来的多余字形轮廓",
        "problem": "一条只存放在 defs 里的三角形路径，即使从未显示，也会被 SVGPath.draw 画进字形。",
        "solution": "按文档顺序遍历，跳过 defs、symbol、clipPath、mask、marker 和 pattern 子树。依据评审反馈，每次绘制遇到不支持的 use 引用只警告一次。",
        "proof": "原版在 6 类定义元素中都画出了多余轮廓。修复后，ElementTree 和 lxml 各通过 95 项 svgLib 测试。另测 501 个引用只提示一次，旁边的线段绘制正常。",
        "caveat": "解析器尚未展开 use 引用。若全部图形都依赖引用，输出仍可能为空。"
      },
      "en": {
        "title": "Keep SVG definitions out of glyph outlines",
        "problem": "SVGPath.draw could draw a triangle stored in defs even if the visible artwork never referenced it.",
        "solution": "Visit elements in document order and skip defs, symbol, clipPath, mask, marker and pattern subtrees. Following review feedback, warn once per draw about unsupported use references.",
        "proof": "The original code drew extra contours in all six cases. All 95 svgLib tests passed with both ElementTree and lxml. A separate test with 501 references emitted one warning and preserved the adjacent line.",
        "caveat": "The parser still does not expand use references. A document that relies entirely on them may produce an empty glyph."
      }
    },
    {
      "id": "smartsearch-92",
      "repo": "konbakuyomu/smartsearch",
      "pr": {
        "number": 92,
        "url": "https://github.com/konbakuyomu/smartsearch/pull/92",
        "state": "MERGED",
        "isDraft": false,
        "createdAt": "2026-12-10T10:12:55Z",
        "mergedAt": "2026-12-14T03:07:33Z",
        "closedAt": "2026-12-14T03:07:33Z"
      },
      "issue": null,
      "commits": [
        {
          "sha": "1255edf348d783bbcca29676248311ab290b3943",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/1255edf348d783bbcca29676248311ab290b3943",
          "isMerge": false
        }
      ],
      "merge": {
        "sha": "c9bbfdf571a95852e91335da80c44630f6e882b6",
        "url": "https://github.com/konbakuyomu/smartsearch/commit/c9bbfdf571a95852e91335da80c44630f6e882b6"
      },
      "checks": "SUCCESS",
      "reviewDecision": null,
      "mergeable": null,
      "adopted": null,
      "zh": {
        "title": "把接口连通、返回链接和实际联网分开核验",
        "problem": "模型给出的回答含有网址时，诊断工具可能误判本次请求已经执行了联网搜索。",
        "solution": "分别报告接口连通性、来源数量和搜索工具完成事件。复用 JSON 与流式响应解析逻辑，让脚本按需检查 web_search_verified。",
        "proof": "增加 8 个离线用例，包括有链接但无完成记录、工具完成但无来源。分支测试 1,512 项通过、4 项跳过。",
        "caveat": "缺少完成记录只能说明客户端没观察到该事件，不能据此断定服务商不支持联网。"
      },
      "en": {
        "title": "Separate connectivity, citations and verified web searches",
        "problem": "A model answer containing a URL could make diagnostics report that a web search had run.",
        "solution": "Report endpoint connectivity, source count and completed tool events separately. Reuse the JSON and streaming parsers to expose web_search_verified.",
        "proof": "Added eight offline cases, including a URL without a completed call and a completed call without sources. The branch passed 1,512 tests and skipped four.",
        "caveat": "A missing event only describes what the client observed during that request."
      }
    },
    {
      "id": "smartsearch-93",
      "repo": "konbakuyomu/smartsearch",
      "pr": {
        "number": 93,
        "url": "https://github.com/konbakuyomu/smartsearch/pull/93",
        "state": "OPEN",
        "isDraft": false,
        "createdAt": "2026-12-10T12:03:33Z",
        "mergedAt": null,
        "closedAt": null
      },
      "issue": null,
      "commits": [
        {
          "sha": "5f60358af56d82821b37c1ab96e7e60c1d7ad2d3",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/5f60358af56d82821b37c1ab96e7e60c1d7ad2d3",
          "isMerge": false
        },
        {
          "sha": "6bc55f339730a1e005843b7ce1460fb2fd50f577",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/6bc55f339730a1e005843b7ce1460fb2fd50f577",
          "isMerge": true
        }
      ],
      "merge": null,
      "checks": "PENDING",
      "reviewDecision": null,
      "mergeable": "MERGEABLE",
      "adopted": null,
      "zh": {
        "title": "一次并行检索，保留每个链接的来路",
        "problem": "常规搜索在一个渠道成功后就可以返回，难以对照多家服务各自找到了哪些链接。",
        "solution": "新增 collect 命令，并发调用点名的渠道，按指定顺序合并候选链接，去除常见跟踪参数后比较地址，并保留发现渠道与失败状态。",
        "proof": "新增 22 项离线测试，覆盖并发、超时、去重、部分成功和来源记录。同步上游代码并解决两份语言表冲突后，试合并版本通过 1,539 项，跳过 4 项。另有 3 项 macOS 签名测试失败，未改动的主分支也能复现。",
        "caveat": "只收集候选链接，不读取正文。不同 URL 也可能转载同一份材料。"
      },
      "en": {
        "title": "Search multiple providers and keep each link’s provenance",
        "problem": "A normal search can stop at the first success, making it hard to compare what each provider found.",
        "solution": "Add collect to query selected providers in parallel. Merge links in provider order, ignore common tracking parameters during comparison and retain per-provider results and errors.",
        "proof": "Added 22 offline tests for concurrency, timeout, deduplication, partial success and provenance. Resolved both translation conflicts. The local test merge passed 1,539 tests, with four skipped. Three macOS signing failures also reproduced on unmodified main.",
        "caveat": "Collection discovers links without reading the pages. Distinct URLs may carry the same material."
      }
    },
    {
      "id": "smartsearch-91",
      "repo": "konbakuyomu/smartsearch",
      "pr": {
        "number": 91,
        "url": "https://github.com/konbakuyomu/smartsearch/pull/91",
        "state": "OPEN",
        "isDraft": false,
        "createdAt": "2026-12-10T09:24:11Z",
        "mergedAt": null,
        "closedAt": null
      },
      "issue": null,
      "commits": [
        {
          "sha": "601b0a360349ea884777765c3749c85faa6ea786",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/601b0a360349ea884777765c3749c85faa6ea786",
          "isMerge": false
        },
        {
          "sha": "5a38082c19f5258807cdbd6219d1606a9de2c13b",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/5a38082c19f5258807cdbd6219d1606a9de2c13b",
          "isMerge": true
        }
      ],
      "merge": null,
      "checks": "PENDING",
      "reviewDecision": null,
      "mergeable": "MERGEABLE",
      "adopted": null,
      "zh": {
        "title": "从 Gemini 原生响应中提取 Google 搜索来源",
        "problem": "只解析回答正文会漏掉 Gemini 的来源元数据，也会混入模型自行生成的链接。",
        "solution": "加入实验性 Gemini 渠道。调用 generateContent 后，从 groundingMetadata 中提取网页链接、去重和限量，排除纯正文链接。",
        "proof": "18 项离线适配器用例覆盖配置、元数据、协议异常和重定向。同步上游代码并解决两份语言表和一份能力表的冲突后，试合并版本通过 1,536 项，跳过 4 项。另有 3 项 macOS 签名测试失败，未改动的主分支也能复现。",
        "caveat": "使用模拟 HTTP 响应验证，尚未用实际 Gemini 服务完成端到端验收。"
      },
      "en": {
        "title": "Extract Google Search sources from native Gemini responses",
        "problem": "Reading only generated text can miss Gemini’s source metadata and admit links the model generated on its own.",
        "solution": "Add an experimental generateContent adapter. Extract web links from groundingMetadata, remove duplicates and cap the results without parsing links from prose.",
        "proof": "Eighteen offline adapter tests cover configuration, metadata, protocol errors and redirects. Reconciled the translations and provider index. The local test merge passed 1,536 tests, with four skipped. Three macOS signing failures also reproduced on unmodified main.",
        "caveat": "The adapter used simulated HTTP responses. A live Gemini end-to-end run is still outstanding."
      }
    },
    {
      "id": "smartsearch-31",
      "repo": "konbakuyomu/smartsearch",
      "pr": {
        "number": 31,
        "url": "https://github.com/konbakuyomu/smartsearch/pull/31",
        "state": "CLOSED",
        "isDraft": true,
        "createdAt": "2026-08-21T04:56:08Z",
        "mergedAt": null,
        "closedAt": "2026-08-31T19:16:04Z"
      },
      "issue": null,
      "commits": [
        {
          "sha": "1122195ec0573892794f041fad981486476ddc5a",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/1122195ec0573892794f041fad981486476ddc5a",
          "isMerge": false
        }
      ],
      "merge": null,
      "checks": null,
      "reviewDecision": null,
      "mergeable": null,
      "adopted": {
        "pr": {
          "number": 33,
          "url": "https://github.com/konbakuyomu/smartsearch/pull/33"
        },
        "commit": {
          "sha": "5f324c5a4bc1bee07d4607ebc0ee0c8187bc6b22",
          "url": "https://github.com/konbakuyomu/smartsearch/commit/5f324c5a4bc1bee07d4607ebc0ee0c8187bc6b22"
        }
      },
      "zh": {
        "title": "为 OpenAI 兼容渠道加入 Responses API",
        "problem": "通用渠道固定使用 Chat Completions，只提供 Responses API 的服务无法作为主搜索渠道。",
        "solution": "加入可选的 Responses 模式，解析流式和非流式输出以及 URL 引用。为两种协议分别维护流式请求的失败记录。",
        "proof": "提交时的测试记录为 429 项通过。流式和非流式请求均在兼容端点做过冒烟测试。",
        "caveat": "原 PR #31 已关闭。维护者在 #33 整合此项功能，提交 5f324c5 保留了共同作者署名。"
      },
      "en": {
        "title": "Add Responses API support to the OpenAI-compatible provider",
        "problem": "The generic provider used only Chat Completions, excluding services that offered only the Responses API.",
        "solution": "Add an opt-in Responses mode, parse streamed and non-streamed output and URL citations, and keep streaming failure records separate for the two protocols.",
        "proof": "The original PR reported 429 passing tests and smoke checks for both response modes on a compatible endpoint.",
        "caveat": "PR #31 closed without a merge. The maintainer integrated the feature in #33 and retained co-author credit in 5f324c5."
      }
    }
  ]
};
