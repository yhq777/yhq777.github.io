// Read before first paint so following a shared link never flashes another theme.
(() => {
  const q = new URLSearchParams(location.search);
  let saved;
  try {
    saved = localStorage.getItem("hq-style");
  } catch {}
  const style = q.get("style") || saved;
  document.documentElement.dataset.style = ["cinema", "blueprint"].includes(style)
    ? style
    : "paper";
  document.documentElement.lang = (
    q.has("lang") ? q.get("lang") === "zh" : navigator.language.startsWith("zh")
  )
    ? "zh-CN"
    : "en";
})();
