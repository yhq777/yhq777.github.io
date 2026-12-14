// Folio: a stack of individual paper leaves along a closed three-dimensional curve.
// Each leaf is a rounded superellipse in the curve's normal plane.
function folio(ctx, w, h, azimuth, tilt, theme = "paper", twist = 0) {
  const { sin, cos, pow, abs, PI, sign, hypot } = Math;
  const tau = 2 * PI,
    wire = theme === "blueprint",
    night = theme === "cinema";
  const unit = (a) => {
    const d = hypot(...a);
    return a.map((v) => v / d);
  };
  const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
  const mix = (a, b, x, y) => a.map((v, i) => v * x + b[i] * y);
  const curve = (t) => [
    0.82 * cos(t) + 1.64 * cos(2 * t + 0.65),
    0.82 * sin(t) - 1.64 * sin(2 * t + 0.65),
    0.92 * sin(3 * t + 0.65),
  ];
  function rotate([x, y, z]) {
    const a = x * cos(azimuth) - z * sin(azimuth),
      b = x * sin(azimuth) + z * cos(azimuth);
    const c = y * cos(tilt) + b * sin(tilt),
      d = b * cos(tilt) - y * sin(tilt);
    return [a * 0.94 - c * 0.341, a * 0.341 + c * 0.94, d];
  }
  const s = Math.min(w, h * 1.04) / 7.26;
  const project = ([x, y, z]) => [
    w * 0.497 + (x * s * 12) / (12 - z),
    h * 0.491 + (y * s * 12) / (12 - z),
  ];
  const leaves = [],
    count = wire ? 158 : 308;
  for (let i = 0; i < count; i++) {
    const t = (i * tau) / count,
      p = curve(t),
      n = unit(mix(curve(t + 0.001), curve(t - 0.001), 1, -1));
    const a = unit(cross(n, [0, 0, 1])),
      b = cross(n, a);
    const theta = t * 1.5 - 0.35 + twist,
      u = mix(a, b, cos(theta), sin(theta)),
      v = cross(n, u);
    const half = 0.72 + 0.14 * sin(t * 3 + 1.3),
      depth = 0.455 + 0.085 * cos(t * 3);
    const pu = rotate(u),
      pv = rotate(v),
      pn = rotate(n),
      pos = rotate(p);
    const at = (j, k) => project(mix(mix(pos, pu, 1, j * half), pv, 1, k * depth));
    const pts = [];
    for (let q = 0; q < 36; q++) {
      const r = (q * tau) / 36,
        ax = (x) => sign(x) * pow(abs(x), 0.32);
      pts.push(at(ax(cos(r)), ax(sin(r))));
    }
    leaves.push({ pos, pts, at, pn, pu, pv, t, i });
  }
  ctx.clearRect(0, 0, w, h);
  const color = (a, b, t) => {
    const x = Math.max(0, Math.min(1, t));
    return "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * x)).join(",") + ")";
  };
  const dark = night ? [41, 15, 8] : [76, 13, 9],
    mid = night ? [219, 119, 45] : [250, 61, 22],
    light = night ? [255, 243, 193] : [255, 204, 141];
  const ink = (t) => (t < 0.55 ? color(dark, mid, t / 0.55) : color(mid, light, (t - 0.55) / 0.45));
  ctx.lineJoin = "round";
  leaves.sort((a, b) => a.pos[2] - b.pos[2]);
  for (const { pos, pts, at, pn, pu, pv, t, i } of leaves) {
    ctx.beginPath();
    ctx.moveTo(...pts[0]);
    for (let j = 1; j < pts.length; j++) ctx.lineTo(...pts[j]);
    ctx.closePath();
    if (wire) {
      ctx.fillStyle = "#163aca";
      ctx.fill();
      ctx.lineWidth = Math.max(0.72, s * 0.007);
      ctx.strokeStyle = "rgba(222,241,255," + (0.67 + 0.28 * Math.tanh(pos[2])) + ")";
      ctx.stroke();
      continue;
    }
    const z = pos[2],
      f = sign(pn[2]),
      shade = (-pn[0] * 0.33 - pn[1] * 0.84 + pn[2] * 0.39) * f,
      facing = abs(pn[2]);
    const ao = 0.08 * z,
      shine = 0.18 * pow(abs(cos(t * 3 + 0.2)), 4);
    const k = 0.37 + 0.32 * shade + ao - 0.15 * (1 - facing);
    const start = at(-1, -0.45),
      end = at(1, 0.45);
    const g = ctx.createLinearGradient(...start, ...end),
      lightU = pu[1] * 0.38 + pu[0] * 0.15;
    g.addColorStop(0, ink(k + 0.22 + lightU + shine));
    g.addColorStop(0.12, ink(k + 0.15 + lightU));
    g.addColorStop(0.52, ink(k - 0.13));
    g.addColorStop(0.83, ink(k + 0.06 - lightU));
    g.addColorStop(1, ink(k + 0.27 - lightU + shine));
    ctx.fillStyle = g;
    ctx.fill();
    const edge = ctx.createLinearGradient(...start, ...end);
    edge.addColorStop(0, ink(0.72 + lightU + ao));
    edge.addColorStop(0.32, ink(0.46 + lightU + ao));
    edge.addColorStop(0.7, ink(0.39 + ao - lightU));
    edge.addColorStop(1, ink(0.79 + ao - lightU));
    ctx.strokeStyle = edge;
    ctx.lineWidth = Math.max(0.74, s * 0.009);
    ctx.stroke();
  }
}
if (typeof module !== "undefined") module.exports = folio;
