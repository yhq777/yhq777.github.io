"use strict";
const get = (id) => document.getElementById(id);
const labels = Array.from(document.querySelectorAll("[data-zh]"), (el) => [el, el.textContent]);
const args = new URLSearchParams(location.search);
let zh = args.has("lang") ? args.get("lang") === "zh" : navigator.language.startsWith("zh");
const t = (en, cn) => (zh ? cn : en);
const slider = get("depth");
const N = 24,
  row = 12;
// This drawing is fixed to the Eclipse study in Shape Lab 0.2.
const mask = (test) =>
  Array.from({ length: N }, (_, y) =>
    Array.from({ length: N }, (_, x) => test(x - 11.5, y - 11.5)),
  );
const moon = mask((x, y) => Math.hypot(x, y) < 10.9 && Math.hypot(x - 6, y) > 10.3);
const sun = mask((x, y) => {
  const r = Math.hypot(x, y);
  return r > 4 && r < 9.5 + 1.4 * Math.cos(12 * Math.atan2(y, x));
});

// A single straight run spans the same seven X coordinates on rows 12–14.
// Its one new depth either touches the row above, below, both or neither.
function contacts(i) {
  return Number(sun[row - 1][i]) + Number(sun[row + 1][i]);
}

function renderMask(id, mask, first, last, selected = -1) {
  const canvas = get(id),
    ctx = canvas.getContext("2d");
  const cell = canvas.width / N,
    gap = cell > 24 ? 3 : 1;
  ctx.fillStyle = "#f3f2eb";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let y = first; y <= last; y++)
    for (let x = 0; x < N; x++) {
      const joint = y === row;
      const filled = joint && selected >= 0 ? x === selected : mask[y][x];
      ctx.fillStyle = joint ? (filled ? "#2147d3" : "#dce3fa") : filled ? "#222424" : "#e1e0d8";
      ctx.fillRect(cell * x + gap, cell * (y - first) + gap, cell - 2 * gap, cell - 2 * gap);
    }
}

function update() {
  const c = Number(slider.value),
    x = c - 1,
    n = 3 - contacts(x);
  renderMask("moon", moon, 0, 23);
  renderMask("sun", sun, 0, 23, x);
  renderMask("strip", sun, 11, 13, x);
  get("column").textContent = t("Column " + c + " / 24", "第 " + c + " 列 / 24");
  slider.setAttribute("aria-valuetext", get("column").textContent);
  get("moon").setAttribute(
    "aria-label",
    t("A crescent. Seven blue pixels fill row 13.", "正面月牙始终完整。第 13 行补回七格。"),
  );
  get("sun").setAttribute(
    "aria-label",
    t(
      "Side view with a single pixel at column " + c,
      "侧面第 13 行只放了一个点，位于第 " + c + " 列。",
    ),
  );
  get("pieces").textContent = t(n + (n === 1 ? " piece" : " pieces"), n + " 块");
  get("reason").textContent = [
    "",
    t(
      "All seven blocks join the layers above and below.",
      "这一排同时接上了上下两层，整件雕塑连起来了。",
    ),
    t(
      "The row touches the top half only. The gap below is still open.",
      "这一排只贴到上半边，下面还有空隙。",
    ),
    t(
      "The new row touches neither half. All seven blocks float together.",
      "新加的一排上下都没挨着，七个方块一起悬空。",
    ),
  ][n];
  document
    .querySelectorAll("[data-value]")
    .forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.value) === c)));
}

function localize() {
  document.documentElement.lang = t("en", "zh-CN");
  document.title = t("One pixel, three pieces · Huaiqian Ye", "补上一格，碎成三块 · Huaiqian Ye");
  for (const [el, en] of labels) el.textContent = t(en, el.dataset.zh);
  get("language").hidden = false;
  get("language").textContent = t("中文", "EN");
  get("home").href = get("back").href =
    "../?lang=" + t("en", "zh") + "&style=" + document.documentElement.dataset.style;
  get("draw").href =
    "https://yhq777.github.io/proof-of-merge/lab/?design=monogram&lang=" + t("en", "zh");
  document
    .querySelector("video")
    .setAttribute("aria-label", t("Silent film showing the two repairs", "对比两次修补的无声短片"));
  update();
}
get("language").onclick = () => {
  zh = !zh;
  const url = new URL(location.href);
  url.searchParams.set("lang", t("en", "zh"));
  history.replaceState(null, "", url);
  localize();
};
slider.oninput = update;
document.querySelectorAll("[data-value]").forEach(
  (b) =>
    (b.onclick = () => {
      slider.value = b.dataset.value;
      update();
    }),
);
for (const id of ["strip", "sun"]) {
  const canvas = get(id);
  function seek(e) {
    const r = canvas.getBoundingClientRect();
    slider.value = Math.min(N, Math.max(1, 1 + Math.floor(((e.clientX - r.left) * N) / r.width)));
    update();
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    seek(e);
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) seek(e);
  };
}
localize();

function progress() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  get("progress").style.transform =
    "scaleX(" + Math.max(0, Math.min(1, scrollY / Math.max(1, distance))) + ")";
}
window.addEventListener("scroll", progress, { passive: true });
window.addEventListener("resize", progress);
progress();
