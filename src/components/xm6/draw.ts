export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const ss = (e0: number, e1: number, x: number) => {
  if (e1 <= e0) return x >= e1 ? 1 : 0;
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export function explodeAmount(p: number) {
  return Math.min(ss(0.15, 0.48, p), 1 - ss(0.53, 0.86, p));
}

type Ctx = CanvasRenderingContext2D;

function radial(
  ctx: Ctx,
  x: number,
  y: number,
  r: number,
  stops: [number, string][]
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

function ellipseStroke(
  ctx: Ctx,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  lw: number,
  style: string | CanvasGradient,
  a0 = 0,
  a1 = Math.PI * 2
) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, a0, a1);
  ctx.lineWidth = lw;
  ctx.strokeStyle = style;
  ctx.stroke();
}

function shellBody(
  ctx: Ctx,
  x: number,
  y: number,
  s: number,
  rot: number
) {
  const rx = 96 * s;
  const ry = 118 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = radial(
    ctx,
    -rx * 0.32,
    -ry * 0.45,
    rx * 2.05,
    [
      [0, "#33373d"],
      [0.35, "#1b1e22"],
      [0.72, "#101216"],
      [1, "#08090b"],
    ]
  );
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, ry * 0.18, rx * 0.82, ry * 0.74, 0, 0, Math.PI);
  ctx.fillStyle = "rgba(0,0,0,0.38)";
  ctx.fill();

  const rim = ctx.createLinearGradient(-rx, -ry, rx * 0.7, ry * 0.6);
  rim.addColorStop(0, "rgba(255,255,255,0.30)");
  rim.addColorStop(0.5, "rgba(255,255,255,0.04)");
  rim.addColorStop(1, "rgba(0,214,255,0.10)");
  ellipseStroke(ctx, 0, 0, rx - 1.4 * s, ry - 1.4 * s, 0, 2.2 * s, rim);

  ellipseStroke(
    ctx,
    0,
    0,
    rx * 0.86,
    ry * 0.9,
    0,
    8 * s,
    "rgba(0,0,0,0.35)"
  );

  ctx.beginPath();
  ctx.roundRect
    ? ctx.roundRect(-13 * s, -ry - 4 * s, 26 * s, 10 * s, 4 * s)
    : ctx.rect(-13 * s, -ry - 4 * s, 26 * s, 10 * s);
  ctx.fillStyle = "#14161a";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -ry + 1 * s, 2.6 * s, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fill();

  ctx.restore();
}

function cushionRing(
  ctx: Ctx,
  x: number,
  y: number,
  s: number,
  rot: number
) {
  const rx = 70 * s;
  const ry = 92 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  const g = ctx.createLinearGradient(0, -ry, 0, ry);
  g.addColorStop(0, "#202329");
  g.addColorStop(0.55, "#131519");
  g.addColorStop(1, "#0a0b0d");
  ellipseStroke(ctx, 0, 0, rx, ry, 0, 24 * s, g);

  ellipseStroke(ctx, 0, 0, rx - 15 * s, ry - 16 * s, 0, 3 * s, "rgba(0,0,0,0.55)");
  ellipseStroke(ctx, 0, 0, rx + 11 * s, ry + 12 * s, 0, 2 * s, "rgba(255,255,255,0.03)");

  ellipseStroke(
    ctx,
    0,
    0,
    rx * 0.96,
    ry * 0.97,
    0,
    7 * s,
    "rgba(255,255,255,0.06)",
    Math.PI * 1.08,
    Math.PI * 1.62
  );
  ctx.restore();
}

function driverUnit(ctx: Ctx, x: number, y: number, s: number, e: number) {
  const r = 46 * s;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = radial(ctx, x - r * 0.35, y - r * 0.4, r * 1.8, [
    [0, "#464c56"],
    [0.5, "#23262d"],
    [1, "#0e1013"],
  ]);
  ctx.fill();
  ellipseStroke(ctx, x, y, r - 0.8 * s, r - 0.8 * s, 0, 1.6 * s, "rgba(255,255,255,0.10)");

  ellipseStroke(ctx, x, y, 37 * s, 37 * s, 0, 1.4 * s, "rgba(0,0,0,0.28)");
  ellipseStroke(ctx, x, y, 29 * s, 29 * s, 0, 1.2 * s, "rgba(0,0,0,0.22)");

  ellipseStroke(
    ctx,
    x,
    y,
    21.5 * s,
    21.5 * s,
    0,
    3.4 * s,
    "rgba(226,150,88,0.34)"
  );

  ctx.beginPath();
  ctx.arc(x, y, 13 * s, 0, Math.PI * 2);
  ctx.fillStyle = radial(ctx, x - 4 * s, y - 5 * s, 22 * s, [
    [0, "#5f6774"],
    [0.55, "#2a2e36"],
    [1, "#15171c"],
  ]);
  ctx.fill();

  if (e > 0.02) {
    ctx.save();
    ctx.shadowColor = "rgba(0,214,255,0.9)";
    ctx.shadowBlur = 10 * e;
    ctx.beginPath();
    ctx.arc(x, y, 2.6 * s, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,214,255,${0.25 + 0.55 * e})`;
    ctx.fill();
    ctx.restore();
  }
}

function magnetUnit(ctx: Ctx, x: number, y: number, s: number) {
  const r = 31 * s;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = radial(ctx, x - r * 0.3, y - r * 0.35, r * 1.7, [
    [0, "#3a4049"],
    [0.55, "#1d2127"],
    [1, "#0d0f12"],
  ]);
  ctx.fill();
  ellipseStroke(ctx, x, y, r - 0.8 * s, r - 0.8 * s, 0, 1.5 * s, "rgba(255,255,255,0.09)");
  ellipseStroke(ctx, x, y, 21 * s, 21 * s, 0, 2 * s, "rgba(255,255,255,0.05)");
  ctx.beginPath();
  ctx.arc(x, y, 7 * s, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fill();
}

function headband(
  ctx: Ctx,
  cx: number,
  arcCy: number,
  R: number,
  s: number,
  e: number
) {
  const bandGrad = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
  bandGrad.addColorStop(0, "#26292e");
  bandGrad.addColorStop(0.5, "#121419");
  bandGrad.addColorStop(1, "#26292e");

  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, arcCy, R, Math.PI * 1.02, Math.PI * 1.98);
  ctx.lineWidth = 34 * s;
  ctx.strokeStyle = bandGrad;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, arcCy, R + 6 * s, Math.PI * 1.14, Math.PI * 1.52);
  ctx.lineWidth = 7 * s;
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, arcCy, R - 12 * s, Math.PI * 1.2, Math.PI * 1.8);
  ctx.lineWidth = 13 * s;
  ctx.strokeStyle = "rgba(0,0,0,0.5)";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - R * 0.99, arcCy - R * 0.14);
  ctx.lineTo(cx - R * 0.94, arcCy + 26 * s);
  ctx.moveTo(cx + R * 0.99, arcCy - R * 0.14);
  ctx.lineTo(cx + R * 0.94, arcCy + 26 * s);
  ctx.lineWidth = 10 * s;
  ctx.strokeStyle = "#17191d";
  ctx.stroke();

  ctx.lineWidth = 1 * s;
  ctx.strokeStyle = `rgba(255,255,255,${0.12 + 0.08 * e})`;
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + side * (R * 0.965), arcCy - 2 * s + i * 9 * s);
      ctx.lineTo(cx + side * (R * 0.965 + 7 * s * side), arcCy - 2 * s + i * 9 * s);
      ctx.stroke();
    }
  }
}

function yoke(ctx: Ctx, x: number, topY: number, botY: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, topY);
  ctx.quadraticCurveTo(x * 1.01, (topY + botY) / 2, x, botY);
  ctx.lineWidth = 7 * s;
  ctx.strokeStyle = "#191b20";
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.lineWidth = 1.6 * s;
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x, botY, 9 * s, 0, Math.PI * 2);
  ctx.fillStyle = "#1e2126";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, botY - 2 * s, 6.5 * s, Math.PI, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1.6 * s;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, botY, 2.4 * s, 0, Math.PI * 2);
  ctx.fillStyle = "#0a0b0d";
  ctx.fill();
}

function micArray(
  ctx: Ctx,
  x: number,
  y: number,
  s: number,
  rot: number,
  side: number,
  e: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  for (let i = 0; i < 6; i++) {
    const a = (-128 + i * 17) * (Math.PI / 180);
    const mx = Math.cos(a) * 100 * s;
    const my = Math.sin(a) * 122 * s;
    ctx.beginPath();
    ctx.arc(mx, my, 2.7 * s, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,214,255,${0.22 + 0.6 * e})`;
    ctx.fill();
    if (e > 0.25) {
      ctx.save();
      ctx.shadowColor = "rgba(0,214,255,0.9)";
      ctx.shadowBlur = 7 * e;
      ctx.fill();
      ctx.restore();
    }
    void side;
  }
  ctx.restore();
}

function pcbBoard(ctx: Ctx, x: number, y: number, s: number, seed: number) {
  const w = 64 * s;
  const h = 42 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(seed * 0.06 - 0.03);
  ctx.beginPath();
  ctx.roundRect
    ? ctx.roundRect(-w / 2, -h / 2, w, h, 6 * s)
    : ctx.rect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = "#0c110f";
  ctx.fill();
  ctx.lineWidth = 1.2 * s;
  ctx.strokeStyle = "rgba(0,214,255,0.22)";
  ctx.stroke();

  ctx.strokeStyle = "rgba(0,214,255,0.30)";
  ctx.lineWidth = 1 * s;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 6 * s, -h / 2 + 8 * s);
  ctx.lineTo(-6 * s, -h / 2 + 8 * s);
  ctx.lineTo(-6 * s, 0);
  ctx.moveTo(w / 2 - 6 * s, h / 2 - 9 * s);
  ctx.lineTo(8 * s, h / 2 - 9 * s);
  ctx.lineTo(8 * s, 2 * s);
  ctx.stroke();

  const cw = 18 * s;
  ctx.fillStyle = "#141b18";
  ctx.fillRect(-cw / 2, -cw / 2, cw, cw);
  ctx.strokeStyle = "rgba(0,214,255,0.5)";
  ctx.strokeRect(-cw / 2, -cw / 2, cw, cw);
  ctx.restore();
}

function label(
  ctx: Ctx,
  text: string,
  tx: number,
  ty: number,
  align: CanvasTextAlign,
  alpha: number,
  s: number
) {
  ctx.font = `${Math.max(10, 11 * s)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = `${Math.max(1, 1.6 * s)}px`;
  } catch {
    void 0;
  }
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = `rgba(255,255,255,${0.52 * alpha})`;
  ctx.fillText(text.toUpperCase(), tx, ty);
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = "0px";
  } catch {
    void 0;
  }
}

function elbow(
  ctx: Ctx,
  px: number,
  py: number,
  dir: number,
  len: number,
  alpha: number,
  s: number
) {
  const midX = px + dir * 26 * s;
  const endX = midX + dir * len * s;
  const midY = py - 16 * s;
  ctx.strokeStyle = `rgba(255,255,255,${0.20 * alpha})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(midX, midY);
  ctx.lineTo(endX, midY);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px, py, 2.6 * s, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(0,214,255,${0.85 * alpha})`;
  ctx.fill();
  return { endX, midY };
}

export function drawScene(
  ctx: Ctx,
  w: number,
  h: number,
  p: number,
  time: number,
  reduced: boolean
) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);

  const s = Math.min(w / 1160, h / 840);
  const e = explodeAmount(p);
  const bob = reduced ? 0 : Math.sin(time * 0.8) * 3 * s;
  const pulse = reduced ? 1 : 0.9 + 0.1 * Math.sin(time * 1.3);
  const cy = h * 0.54 + bob;
  const cx = w / 2;

  ctx.beginPath();
  ctx.arc(cx, cy, 430 * s, 0, Math.PI * 2);
  ctx.fillStyle = radial(ctx, cx, cy, 430 * s, [
    [0, `rgba(0,80,255,${0.11 * pulse * (1 - 0.55 * e)})`],
    [0.6, "rgba(0,80,255,0.04)"],
    [1, "rgba(0,80,255,0)"],
  ]);
  ctx.fill();

  if (e > 0.01) {
    ctx.beginPath();
    ctx.arc(cx, cy, 600 * s, 0, Math.PI * 2);
    ctx.fillStyle = radial(ctx, cx, cy, 600 * s, [
      [0, `rgba(0,214,255,${0.06 * e})`],
      [1, "rgba(0,214,255,0)"],
    ]);
    ctx.fill();
  }

  const floorY = cy + 300 * s;
  ctx.beginPath();
  ctx.ellipse(cx, floorY, 380 * s, 56 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = radial(ctx, cx, floorY, 380 * s, [
    [0, `rgba(0,110,255,${0.13 * (1 - 0.45 * e)})`],
    [1, "rgba(0,110,255,0)"],
  ]);
  ctx.fill();

  const baseCup = 205 * s;
  const spread = 250 * s * e;
  const shellRot = (side: number) => -side * 0.07 * (1 + 0.5 * e);

  const bandArcCy = cy - 60 * s - 190 * s * e;
  headband(ctx, cx, bandArcCy, 205 * s, s, e);

  const yokeTopL = { x: cx - 196 * s, y: bandArcCy + 30 * s };
  const yokeTopR = { x: cx + 196 * s, y: bandArcCy + 30 * s };

  const shellXL = cx - (baseCup + spread);
  const shellXR = cx + (baseCup + spread);
  const cupY = cy + 60 * s * e;
  const drvXL = cx - (baseCup + spread * 0.45);
  const drvXR = cx + (baseCup + spread * 0.45);
  const magXL = cx - (baseCup + spread * 0.68);
  const magXR = cx + (baseCup + spread * 0.68);
  const cusXL = cx - (baseCup + spread * 1.3);
  const cusXR = cx + (baseCup + spread * 1.3);
  const pcbYL = cy - 120 * s * e + 8 * s;
  const pcbYR = cy - 120 * s * e - 6 * s;
  const pcbXL = cx - (95 * s + spread * 0.18);
  const pcbXR = cx + (95 * s + spread * 0.18);

  cushionRing(ctx, cusXL, cupY + 8 * s * e, s, shellRot(-1) * 0.85);
  cushionRing(ctx, cusXR, cupY + 8 * s * e, s, shellRot(1) * 0.85);
  driverUnit(ctx, drvXL, cy + 34 * s * e, s, e);
  driverUnit(ctx, drvXR, cy + 34 * s * e, s, e);
  magnetUnit(ctx, magXL, cy + 50 * s * e, s);
  magnetUnit(ctx, magXR, cy + 50 * s * e, s);

  yoke(ctx, yokeTopL.x, yokeTopL.y, cupY - 108 * s, s);
  yoke(ctx, yokeTopR.x, yokeTopR.y, cupY - 108 * s, s);

  if (e > 0.02) {
    pcbBoard(ctx, pcbXL, pcbYL, s, 1);
    pcbBoard(ctx, pcbXR, pcbYR, s, -1);
  }

  shellBody(ctx, shellXL, cupY, s, shellRot(-1));
  shellBody(ctx, shellXR, cupY, s, shellRot(1));
  micArray(ctx, shellXL, cupY, s, shellRot(-1), -1, e);
  micArray(ctx, shellXR, cupY, s, shellRot(1), 1, e);

  const ann = ss(0.9, 0.97, e);
  if (ann > 0.01) {
    const compact = w < 780;

    if (!compact) {
      let tip = elbow(ctx, drvXL - 48 * s, cy + 34 * s * e, -1, 62, ann, s);
      label(ctx, "30mm carbon fiber driver", tip.endX - 6 * s, tip.midY - 11 * s, "right", ann, s);
      tip = elbow(ctx, magXL - 34 * s, cy + 50 * s * e, -1, 44, ann, s);
      label(ctx, "neodymium magnet + coil", tip.endX - 6 * s, tip.midY + 16 * s, "right", ann, s);
      tip = elbow(ctx, pcbXR, pcbYR, 1, 52, ann, s);
      label(ctx, "QN3 processing engine", tip.endX + 8 * s, tip.midY - 11 * s, "left", ann, s);
      tip = elbow(ctx, cusXR + 66 * s, cupY + 8 * s * e, 1, 40, ann, s);
      label(ctx, "pressure-free cushion", tip.endX + 8 * s, tip.midY + 16 * s, "left", ann, s);
      tip = elbow(ctx, shellXR + 58 * s, cupY - 84 * s, 1, 58, ann, s);
      label(ctx, "auto nc optimizer · 12 mics", tip.endX + 8 * s, tip.midY - 11 * s, "left", ann, s);
      label(ctx, "sealed acoustic chamber", cx, floorY + 26 * s, "center", ann, s);
    } else {
      const tip = elbow(ctx, drvXL - 40 * s, cy + 34 * s * e, -1, 26, ann, s);
      label(ctx, "30mm cf driver", tip.endX - 4 * s, tip.midY - 10 * s, "right", ann, s);
      const tip2 = elbow(ctx, pcbXR, pcbYR, 1, 22, ann, s);
      label(ctx, "QN3", tip2.endX + 6 * s, tip2.midY - 10 * s, "left", ann, s);
    }

    ctx.strokeStyle = `rgba(255,255,255,${0.10 * ann})`;
    ctx.lineWidth = 1;
    ctx.setLineDash([4 * s, 6 * s]);
    ctx.beginPath();
    ctx.moveTo(drvXL, cy + 34 * s * e);
    ctx.lineTo(drvXR, cy + 34 * s * e);
    ctx.stroke();
    ctx.setLineDash([]);

    label(ctx, `fig. 01 — exploded view`, cx, h - 26 * s, "center", ann, s);
  }

  const vg = ctx.createRadialGradient(
    cx,
    h * 0.5,
    Math.min(w, h) * 0.36,
    cx,
    h * 0.5,
    Math.max(w, h) * 0.75
  );
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.5)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
}
