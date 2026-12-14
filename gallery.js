(() => {
  const canvas = byId("fold"),
    ctx = canvas.getContext("2d");
  const poses = [
    [0.16, 0.17],
    [0.63, -0.29],
    [1.08, 0.51],
    [-0.27, 0.34],
  ];
  let [yaw, pitch] = poses[0],
    pose = 0,
    gesture,
    frame,
    motion;
  function render() {
    const s = Math.max(
      1,
      Math.min(1560, Math.ceil(canvas.clientWidth * Math.min(2, devicePixelRatio))),
    );
    if (canvas.width !== s) canvas.width = canvas.height = s;
    folio(ctx, s, s, yaw, pitch, document.documentElement.dataset.style);
  }
  function request() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  }
  function glide(a, b) {
    cancelAnimationFrame(motion);
    const from = yaw,
      angle = pitch,
      begin = performance.now();
    const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 740;
    function step(t) {
      const x = ms ? Math.min(1, (t - begin) / ms) : 1,
        u = x * x * (3 - 2 * x);
      yaw = from + u * (a - from);
      pitch = angle + u * (b - angle);
      render();
      if (x < 1) motion = requestAnimationFrame(step);
    }
    motion = requestAnimationFrame(step);
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary) return;
    cancelAnimationFrame(motion);
    canvas.setPointerCapture(e.pointerId);
    gesture = [e.clientX, e.clientY, yaw, pitch];
  });
  canvas.onpointermove = (e) => {
    if (!gesture || !canvas.hasPointerCapture(e.pointerId)) return;
    yaw = gesture[2] + (4 * (e.clientX - gesture[0])) / canvas.clientWidth;
    pitch = gesture[3] + (3 * (e.clientY - gesture[1])) / canvas.clientWidth;
    request();
  };
  canvas.onlostpointercapture = () => (gesture = null);
  canvas.onkeydown = (e) => {
    const vector = {
      ArrowLeft: [-0.13, 0],
      ArrowRight: [0.13, 0],
      ArrowDown: [0, 0.13],
      ArrowUp: [0, -0.13],
      Home: [poses[0][0] - yaw, poses[0][1] - pitch],
    }[e.key];
    if (!vector) return;
    e.preventDefault();
    cancelAnimationFrame(motion);
    yaw += vector[0];
    pitch += vector[1];
    request();
  };
  byId("spin").onclick = () => glide(...poses[(pose = (pose + 1) % poses.length)]);
  document.addEventListener("foliochange", request);
  new ResizeObserver(request).observe(canvas);
  const player = byId("player"),
    video = player.querySelector("video");
  document.querySelectorAll(".show").forEach((btn) => {
    const label = btn.nextElementSibling;
    label.querySelector("button").onclick = () => btn.click();
    btn.onclick = () => {
      byId("playing").textContent = label.textContent;
      video.src = btn.dataset.video;
      player.showModal();
      video.play().catch(() => {
        /* Keep the native play button available. */
      });
    };
  });
  player.onclick = (e) => {
    if (e.target === player) player.close();
  };
  byId("close").onclick = () => player.close();
  player.onclose = () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  };
  function digest() {
    const items = records.items,
      merged = items.filter((r) => r.pr.state === "MERGED");
    byId("overview").textContent = text(
      merged.length +
        " of " +
        items.length +
        " pull requests merged across " +
        new Set(items.map((r) => r.repo)).size +
        " projects. Updated " +
        records.updatedAt.slice(0, 10) +
        ".",
      "在 " +
        new Set(items.map((r) => r.repo)).size +
        " 个上游项目提交 " +
        items.length +
        " 个 PR，其中 " +
        merged.length +
        " 个已合入。更新于 " +
        records.updatedAt.slice(0, 10) +
        "。",
    );
    const el = byId("latest");
    el.replaceChildren();
    for (const r of items.slice(0, 7)) {
      const a = document.createElement("a");
      a.href =
        "contributions/?lang=" +
        text("en", "zh") +
        "&style=" +
        document.documentElement.dataset.style +
        "#" +
        r.id;
      const state = {
        OPEN: text("Open", "开放中"),
        MERGED: text("Merged", "已合入"),
        CLOSED: text("Closed", "已关闭"),
      };
      [
        { t3code: "T3 Code", npm: "npm CLI", d3: "D3 · dsv", fonttools: "FontTools", orca: "Orca" }[
          r.id
        ] || r.repo.split("/")[1],
        r[text("en", "zh")].title,
        state[r.pr.state],
        "#" + r.pr.number + " ↗",
      ].forEach((v, i) => {
        const s = document.createElement("span");
        s.textContent = v;
        if (i === 2) s.className = "status " + r.pr.state;
        a.append(s);
      });
      el.append(a);
    }
  }
  digest();
  locale.addEventListener("click", digest);
  document.addEventListener("foliochange", digest);
})();
