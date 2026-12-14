"use strict";
const byId = (id) => document.getElementById(id);
const turn = byId("turn"),
  table = byId("turntable"),
  piece = byId("piece");
const locale = byId("language"),
  audit = byId("audit"),
  review = byId("review");
const space = byId("space");
const params = new URLSearchParams(location.search);
let chinese = params.has("lang")
  ? params.get("lang") === "zh"
  : navigator.language.startsWith("zh");
const labels = [...document.querySelectorAll("[data-zh]")].map((el) => [el, el.textContent]);
const text = (en, zh) => (chinese ? zh : en);
function updateGit() {
  // Recorded outcomes for the two configurations, checked against Git and the merged parser.
  const spaced = space.getAttribute("aria-pressed") === "true";
  space.textContent = spaced
    ? text("Remove the space", "去掉空格")
    : text("Insert a space", "加一个空格");
  byId("config-line").textContent = spaced ? 'url = " "' : 'url = ""';
  byId("git-url").textContent = byId("t3-url").textContent = spaced ? "old.git" : "new.git";
  byId("remote-note").textContent = spaced
    ? text(
        "One quoted space keeps the first URL in the list.",
        "引号里的空格保留了地址列表，Git 仍取第一条。",
      )
    : text(
        "An empty value clears the list. Git takes the next URL.",
        "空字符串清空了地址列表，Git 采用下一条。",
      );
}
function updateAudit() {
  const checked = audit.getAttribute("aria-pressed") === "true";
  byId("audit-result").hidden = !checked;
  audit.textContent = checked
    ? text("Show Git only", "只看 Git 状态")
    : text("Reveal hidden entries", "查看隐藏条目");
}
function updateReview() {
  const revised = review.getAttribute("aria-pressed") === "true";
  review.textContent = revised
    ? text("Compare original", "对照旧字幕")
    : text("Show revision", "查看修改稿");
  byId("translation").innerHTML = revised
    ? "<mark>实验室测得</mark> Echo Air 续航<mark>最多</mark>延长 20%"
    : "EchoAir 续航提升了 20%。";
}
function translate() {
  document.documentElement.lang = chinese ? "zh-CN" : "en";
  for (const [el, en] of labels) el.textContent = chinese ? el.dataset.zh : en;
  document.title = text("Huaiqian Ye — Code, objects & motion", "Huaiqian Ye · 开源、作品与影像");
  document.querySelectorAll(".show").forEach((button) => {
    button.setAttribute(
      "aria-label",
      text("Play · ", "播放 · ") + button.nextElementSibling.textContent,
    );
  });
  locale.hidden = false;
  locale.textContent = text("中文", "EN");
  locale.setAttribute("aria-label", text("切换到简体中文", "Switch to English"));
  piece.setAttribute(
    "aria-label",
    text(
      "One sculpture, a Git branch or a check mark depending on the angle",
      "同一件蓝色雕塑，正面是 Git 分支，侧面是一个对勾",
    ),
  );
  turn.setAttribute("aria-label", text("Rotate sculpture", "旋转雕塑"));
  byId("puzzle").href =
    "https://yhq777.github.io/proof-of-merge/lab/?puzzle=1&lang=" + text("en", "zh");
  document
    .querySelector(".example")
    .setAttribute("aria-label", text("Rotate Eclipse", "旋转日月雕塑"));
  byId("lab").href = "https://yhq777.github.io/proof-of-merge/lab/?lang=" + text("en", "zh");
  document
    .querySelectorAll(".notes")
    .forEach((a) => (a.href = "one-pixel/?lang=" + text("en", "zh")));
  document.querySelector(".music").href =
    "https://yhq777.github.io/brass-choir/?lang=" + text("en", "zh") + "#instrument";
  updateGit();
  updateReview();
  updateAudit();
}
translate();
locale.onclick = () => {
  chinese = !chinese;
  translate();
  const url = new URL(location.href);
  url.searchParams.set("lang", chinese ? "zh" : "en");
  history.replaceState(null, "", url);
};
for (const [button, update] of [
  [review, updateReview],
  [audit, updateAudit],
  [space, updateGit],
])
  button.onclick = () => {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
    update();
  };

// The 25 camera views come from the same 3D mesh. Draw only when the user interacts.
let atlas = null,
  ready = false,
  drag = null,
  tick = null,
  pending = null;
function paint(value) {
  const i = Math.max(0, Math.min(24, Math.round(value)));
  turn.value = String(i);
  byId("angle").textContent = !ready && i !== 12 ? "…" : Math.round((i * 90) / 24) + "°";
  turn.setAttribute("aria-valuetext", byId("angle").textContent);
  if (ready) piece.style.backgroundPosition = (i % 5) * 25 + "% " + Math.floor(i / 5) * 25 + "%";
}
function loadFrames() {
  if (atlas) return;
  atlas = new Image();
  atlas.onload = () => {
    ready = true;
    piece.style.backgroundImage = 'url("assets/turn.webp")';
    piece.style.backgroundSize = "500% 500%";
    paint(+turn.value);
    if (pending !== null) animate(pending);
  };
  atlas.onerror = () => {
    atlas = null;
    pending = null;
    paint(12);
  };
  atlas.src = "assets/turn.webp";
}
function animate(target) {
  if (!ready) {
    pending = target;
    byId("angle").textContent = "…";
    loadFrames();
    return;
  }
  pending = null;
  cancelAnimationFrame(tick);
  const base = +turn.value,
    start = performance.now();
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 670;
  function step(time) {
    const t = Math.min(1, Math.max(0, (time - start) / duration));
    paint(base + (target - base) * t * t * (3 - 2 * t));
    if (t < 1) tick = requestAnimationFrame(step);
  }
  tick = requestAnimationFrame(step);
}
byId("front").onclick = () => animate(0);
byId("side").onclick = () => animate(24);
byId("turntable").parentElement.addEventListener("pointerenter", loadFrames, { once: true });
turn.onfocus = loadFrames;
turn.oninput = () => {
  pending = null;
  cancelAnimationFrame(tick);
  loadFrames();
  paint(+turn.value);
};
table.onpointerdown = (e) => {
  if (!e.isPrimary) return;
  pending = null;
  loadFrames();
  cancelAnimationFrame(tick);
  table.setPointerCapture(e.pointerId);
  drag = [e.clientX, +turn.value];
};
table.onpointermove = (e) => {
  if (drag && table.hasPointerCapture(e.pointerId))
    paint(drag[1] + ((e.clientX - drag[0]) * 40) / table.clientWidth);
};
table.onlostpointercapture = () => {
  drag = null;
};
paint(12);

// The three actual side rows around the gap. The new block is at column 12.
["011111110000000011111110", "000000000001000000000000", "000111110000000011111000"].forEach(
  (pattern, y) => {
    const row = document.querySelectorAll(".mini div")[y];
    for (const bit of pattern) {
      const cell = document.createElement("i");
      if (bit === "1") cell.className = y === 1 ? "pixel" : "filled";
      row.append(cell);
    }
  },
);
