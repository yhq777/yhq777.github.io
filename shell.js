(() => {
  const root = document.documentElement;
  const controls = [...document.querySelectorAll("[data-mode]")];
  const links = [...document.querySelectorAll("a[data-local]")];
  function reflect() {
    controls.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.mode === root.dataset.style)),
    );
    links.forEach((a) => {
      const url = new URL(a.href);
      url.searchParams.set("lang", root.lang === "zh-CN" ? "zh" : "en");
      url.searchParams.set("style", root.dataset.style);
      a.href = url;
    });
  }
  controls.forEach((button) =>
    button.addEventListener("click", () => {
      root.dataset.style = button.dataset.mode;
      try {
        localStorage.setItem("hq-style", root.dataset.style);
      } catch {}
      const url = new URL(location.href);
      url.searchParams.set("style", root.dataset.style);
      history.replaceState(null, "", url);
      reflect();
      document.dispatchEvent(new Event("foliochange"));
    }),
  );
  reflect();
  document.querySelector("#language").addEventListener("click", () => queueMicrotask(reflect));
})();
