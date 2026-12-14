(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement,
    items = records.items;
  const strings = Array.from(document.querySelectorAll("[data-zh]"), (e) => [e, e.textContent]);
  const zh = () => root.lang === "zh-CN",
    t = (en, cn) => (zh() ? cn : en);
  let tab = "ALL";
  function add(parent, type, content, cls) {
    const node = document.createElement(type);
    if (content != null) node.textContent = content;
    if (cls) node.className = cls;
    parent.append(node);
    return node;
  }
  function link(parent, title, url) {
    const a = add(parent, "a", title + " ↗", "minor");
    a.href = url;
    return a;
  }
  const status = (s) =>
    ({ MERGED: t("Merged", "已合入"), OPEN: t("Open", "开放中"), CLOSED: t("Closed", "已关闭") })[
      s
    ];
  function entry(r, opened) {
    const { pr, issue, merge, adopted } = r,
      c = r[t("en", "zh")],
      d = add($("list"), "details", null, "entry");
    d.id = r.id;
    d.open = opened.has(r.id);
    const summary = add(d, "summary"),
      repo = add(summary, "div", null, "repo");
    add(
      repo,
      "strong",
      { t3code: "T3 Code", npm: "npm CLI", d3: "D3 · dsv", fonttools: "FontTools", orca: "Orca" }[
        r.id
      ] || r.repo.split("/")[1],
    );
    add(repo, "span", r.repo.split("/")[0] + "　/　#" + pr.number);
    const desc = add(summary, "div", null, "subject");
    add(desc, "span", c.title);
    const flags = [];
    if (r.mergeable === "CONFLICTING") flags.push(t("Conflicts", "有合并冲突"));
    if (["ERROR", "FAILURE"].includes(r.checks)) flags.push(t("Check failed", "检查未通过"));
    if (r.reviewDecision === "CHANGES_REQUESTED")
      flags.push(t("Changes requested", "评审要求修改"));
    if (pr.isDraft) flags.push(t("Draft", "草稿"));
    if (adopted) flags.push(t("Adopted separately", "另案采纳"));
    if (flags.length) add(desc, "small", flags.join(" · "));
    add(summary, "span", status(pr.state), "status " + pr.state);
    add(summary, "span", null, "toggle").setAttribute("aria-hidden", "true");
    const panel = add(d, "div", null, "panel"),
      meta = add(panel, "aside");
    link(meta, "PR #" + pr.number, pr.url);
    add(meta, "span", t("Opened ", "提交于 ") + pr.createdAt.slice(0, 10));
    if (pr.closedAt)
      add(meta, "span", status(pr.state) + "　" + (pr.mergedAt || pr.closedAt).slice(0, 10));
    if (issue) {
      link(
        meta,
        (issue.own ? t("My issue", "我提出的 Issue") : t("Related issue", "关联 Issue")) +
          " #" +
          issue.number,
        issue.url,
      );
      add(meta, "span", status(issue.state));
    }
    if (r.checks) link(meta, "CI · " + r.checks, pr.url + "/checks");
    if (merge) link(meta, t("Merge ", "合入 ") + merge.sha.slice(0, 7), merge.url);
    if (adopted) {
      link(meta, t("Adopted in #", "另案采纳 #") + adopted.pr.number, adopted.pr.url);
      link(meta, t("Co-author ", "共同署名 ") + adopted.commit.sha.slice(0, 7), adopted.commit.url);
    }
    const body = add(panel, "article");
    for (const [key, en, cn] of [
      ["problem", "Problem", "问题"],
      ["solution", "Approach", "方案"],
      ["proof", "Verification", "验证"],
      ["caveat", "Scope", "边界"],
    ]) {
      if (!c[key]) continue;
      const row = add(body, "div");
      add(row, "h3", t(en, cn));
      add(row, "p", c[key]);
    }
    const row = add(body, "div");
    add(row, "h3", t("Commits", "本人提交"));
    const links = add(row, "div", null, "commits");
    for (const commit of r.commits) {
      const kind = commit.isMerge ? t("Sync ", "同步 ") : "";
      link(links, kind + commit.sha.slice(0, 7), commit.url);
    }
    if (r.id === "t3code")
      link(
        links,
        t("Try it", "交互复现"),
        "../?lang=" + t("en", "zh") + "&style=" + root.dataset.style + "#t3",
      ).setAttribute("data-local", "");
    const url = link(links, t("Permalink", "本条链接"), "#" + r.id);
    url.textContent = t("Permalink #", "本条链接 #");
  }
  const rules = {
    ALL: () => true,
    MERGED: (r) => r.pr.state === "MERGED",
    OPEN: (r) => r.pr.state === "OPEN",
    CLOSED: (r) => r.pr.state === "CLOSED",
    ISSUE: (r) => !!r.issue,
  };
  function visible() {
    return [...$("list").querySelectorAll("details:not([hidden])")];
  }
  function updateExpand() {
    const all = visible();
    $("expand").hidden = !all.length;
    $("expand").textContent = all.every((d) => d.open)
      ? t("Collapse all −", "全部收起 −")
      : t("Expand all +", "全部展开 +");
  }
  function filter() {
    const query = $("search").value.trim().toLowerCase().replace(/^#/, "");
    for (const row of items) {
      const hit = JSON.stringify([
        row.repo,
        row.zh,
        row.en,
        row.pr.number,
        row.issue?.number,
        row.commits.map((c) => c.sha),
        row.merge?.sha,
        row.adopted,
      ])
        .toLowerCase()
        .includes(query);
      $(row.id).hidden = !(rules[tab](row) && hit);
    }
    for (const b of $("tabs").children)
      b.setAttribute("aria-pressed", String(b.dataset.tab === tab));
    const count = visible().length;
    $("count").textContent = t(
      count + " of " + items.length + " entries",
      "显示 " + count + " / " + items.length + " 条",
    );
    $("empty").hidden = count !== 0;
    updateExpand();
  }
  // One strand per PR, grouped on the right by its actual GitHub state.
  function flow() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.querySelector(".flow");
    svg.replaceChildren();
    const make = (parent, tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
      parent.append(node);
      return node;
    };
    for (const [i, state] of ["MERGED", "OPEN", "CLOSED"].entries()) {
      const y = 26 + i * 58;
      const group = items.filter((r) => r.pr.state === state);
      const g = make(svg, "g", { class: "s-" + state });
      group.forEach((r, j) => {
        const v = 8 + (148 * items.indexOf(r)) / Math.max(1, items.length - 1);
        const end = y + (j - (group.length - 1) / 2) * Math.min(6, 43 / group.length);
        const a = make(g, "a", { href: "#" + r.id, "aria-label": r.repo + " #" + r.pr.number });
        make(a, "title", {}).textContent =
          r.repo + " #" + r.pr.number + " · " + r[t("en", "zh")].title;
        make(a, "circle", { cx: 12, cy: v, r: 3.4 });
        const d = "M 20 " + v + " C 120 " + v + " 140 " + end + " 246 " + end;
        make(a, "path", { d, fill: "none", stroke: "currentColor", "stroke-width": 2 });
        make(a, "path", { d, fill: "none", stroke: "transparent", "stroke-width": 11 });
      });
      make(g, "text", { x: 264, y: y + 4 }).textContent = status(state) + "  " + group.length;
    }
  }

  function render() {
    flow();
    for (const [el, en] of strings) el.textContent = t(en, el.dataset.zh);
    $("language").textContent = t("中文", "EN");
    $("search").placeholder = t("Project, issue, commit…", "项目、Issue、提交哈希…");
    document.querySelector(".stamp").textContent =
      t("Snapshot　", "数据快照　") + records.updatedAt.slice(0, 16).replace("T", " ") + " UTC";
    const opened = new Set([...document.querySelectorAll("details[open]")].map((x) => x.id));
    for (const id of ["stats", "list", "tabs"]) $(id).replaceChildren();
    const issues = items.filter(rules.ISSUE);
    for (const [amount, label] of [
      [new Set(items.map((r) => r.repo)).size, t("Upstream projects", "上游项目")],
      [items.length, "Pull requests"],
      [items.filter(rules.MERGED).length, t("Merged", "已合入")],
      [
        new Set(items.flatMap((r) => r.commits.map((c) => c.sha))).size,
        t("Authored commits", "本人提交"),
      ],
      [
        issues.length,
        t(
          "Issues · " + issues.filter((r) => r.issue.own).length + " filed by me",
          "关联 Issue · 本人提出 " + issues.filter((r) => r.issue.own).length + " 个",
        ),
      ],
    ]) {
      const stat = add($("stats"), "div");
      add(stat, "strong", amount);
      add(stat, "span", label);
    }
    for (const [key, rule] of Object.entries(rules)) {
      const b = add(
        $("tabs"),
        "button",
        { ALL: t("All", "全部"), ISSUE: t("With issue", "含 Issue") }[key] || status(key),
      );
      b.dataset.tab = key;
      add(b, "sup", items.filter(rule).length);
      b.onclick = () => {
        tab = key;
        filter();
      };
    }
    items.forEach((r) => entry(r, opened));
    filter();
  }
  function deepLink() {
    const r = items.find((r) => location.hash === "#" + r.id);
    if (!r) return;
    if ($(r.id).hidden) {
      tab = "ALL";
      $("search").value = "";
      filter();
    }
    $(r.id).open = true;
    $(r.id).scrollIntoView({ block: "start", behavior: "instant" });
  }
  $("list").addEventListener("toggle", updateExpand, true);
  $("expand").onclick = () => {
    const list = visible(),
      open = list.some((d) => !d.open);
    list.forEach((d) => (d.open = open));
    updateExpand();
  };
  $("search").oninput = filter;
  $("language").onclick = () => {
    root.lang = t("zh-CN", "en");
    const url = new URL(location.href);
    url.searchParams.set("lang", t("en", "zh"));
    history.replaceState(null, "", url);
    render();
  };
  window.addEventListener("hashchange", deepLink);
  render();
  deepLink();
})();
