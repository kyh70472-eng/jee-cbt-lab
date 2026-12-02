import { drawScene, explodeAmount, clamp } from "./draw";

export interface BeatDef {
  a: number;
  b: number;
  c: number;
  d: number;
  dx: number;
  dy: number;
}

export interface SeqStatus {
  phase: "loading" | "ready";
  pct: number;
  mode: "image" | "procedural";
}

const FRAME_COUNT = Number(process.env.NEXT_PUBLIC_XM6_FRAMES ?? 120);
const FRAME_EXT = process.env.NEXT_PUBLIC_XM6_EXT ?? "webp";
const SEQ_DIR = "/xm6-sequence";

const pad4 = (n: number) => String(n).padStart(4, "0");
const pad3 = (n: number) => String(n).padStart(3, "0");

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => res(img);
    img.onerror = () => rej(new Error(`missing ${src}`));
    img.src = src;
  });
}

class FrameSequence {
  mode: "probing" | "image" | "procedural" = "probing";
  private cache = new Map<number, HTMLImageElement>();
  private inflight = new Set<number>();
  private missing = new Set<number>();
  private order: number[] = [];
  private lastImg: HTMLImageElement | null = null;

  probe(onReady: (mode: "image" | "procedural") => void) {
    loadImg(`${SEQ_DIR}/frame_${pad4(1)}.${FRAME_EXT}`)
      .then((img) => {
        this.cache.set(1, img);
        this.order.push(1);
        this.mode = "image";
        onReady("image");
      })
      .catch(() => {
        this.mode = "procedural";
        onReady("procedural");
      });
  }

  get pct() {
    return this.mode === "procedural" ? 100 : clamp(this.cache.size / FRAME_COUNT) * 100;
  }

  private request(i: number) {
    if (
      this.mode !== "image" ||
      i < 1 ||
      i > FRAME_COUNT ||
      this.cache.has(i) ||
      this.inflight.has(i) ||
      this.missing.has(i) ||
      this.inflight.size >= 14
    )
      return;
    this.inflight.add(i);
    loadImg(`${SEQ_DIR}/frame_${pad4(i)}.${FRAME_EXT}`)
      .then((img) => {
        this.cache.set(i, img);
        this.order.push(i);
        if (this.order.length > 200) {
          const oldest = this.order.shift();
          if (oldest !== undefined && oldest !== i) this.cache.delete(oldest);
        }
      })
      .catch(() => this.missing.add(i))
      .finally(() => this.inflight.delete(i));
  }

  private nearest(i: number): HTMLImageElement | null {
    for (let k = 0; k <= 8; k++) {
      for (const j of [i - k, i + k]) {
        if (j < 1 || j > FRAME_COUNT) continue;
        const im = this.cache.get(j);
        if (im) return im;
      }
    }
    return null;
  }

  draw(ctx: CanvasRenderingContext2D, cw: number, ch: number, p: number, time: number, reduced: boolean) {
    if (this.mode === "image") {
      const f = clamp(Math.round(p * (FRAME_COUNT - 1)) + 1, 1, FRAME_COUNT);
      for (let k = f + 1; k <= Math.min(FRAME_COUNT, f + 24); k++) this.request(k);
      for (let k = Math.max(1, f - 8); k < f; k++) this.request(k);
      const img = this.cache.get(f) ?? this.nearest(f);
      if (img) {
        this.lastImg = img;
        paintContain(ctx, cw, ch, img);
        return;
      }
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, cw, ch);
      return;
    }
    drawScene(ctx, cw, ch, p, time, reduced);
  }
}

function paintContain(
  ctx: CanvasRenderingContext2D,
  cw: number,
  ch: number,
  img: HTMLImageElement
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
}

export interface EngineOpts {
  section: HTMLElement;
  sticky: HTMLElement;
  canvas: HTMLCanvasElement;
  hudFrame: HTMLElement | null;
  beats: BeatDef[];
  beatEls: (HTMLElement | null)[];
  reduced: boolean;
  onStatus: (s: SeqStatus) => void;
  onChapter: (idx: number) => void;
}

export function createEngine(opts: EngineOpts) {
  const { section, sticky, canvas, hudFrame, beats, beatEls, reduced } = opts;
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const seq = new FrameSequence();

  let raf = 0;
  let running = true;
  let p = 0;
  let last = performance.now();
  let cw = 0;
  let ch = 0;
  let chapter = -1;
  let statusSent = false;
  let pctTick = 0;

  const thresholds = [0, 0.17, 0.43, 0.67, 0.875];

  const ro = new ResizeObserver(() => resize());
  ro.observe(sticky);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = sticky.clientWidth;
    ch = sticky.clientHeight;
    canvas.width = Math.max(1, Math.round(cw * dpr));
    canvas.height = Math.max(1, Math.round(ch * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();

  seq.probe((mode) => {
    opts.onStatus({ phase: "ready", pct: 100, mode });
    statusSent = true;
  });

  function targetProgress() {
    const rect = section.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    if (span <= 0) return 0;
    return clamp(-rect.top / span);
  }

  const ss = (e0: number, e1: number, x: number) => {
    if (e1 <= e0) return x >= e1 ? 1 : 0;
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  function updateBeats(prog: number) {
    for (let i = 0; i < beats.length; i++) {
      const el = beatEls[i];
      if (!el) continue;
      const d = beats[i];
      const o = ss(d.a, d.b, prog) * (1 - ss(d.c, d.d, prog));
      if (o <= 0.001) {
        if (el.style.visibility !== "hidden") {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
        }
        continue;
      }
      el.style.visibility = "visible";
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(${(d.dx * (1 - o)).toFixed(2)}px, ${(
        d.dy *
        (1 - o)
      ).toFixed(2)}px, 0)`;
    }
  }

  function frame(now: number) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const target = targetProgress();
    const k = reduced ? 1 : 1 - Math.pow(0.002, dt);
    p += (target - p) * k;
    if (Math.abs(target - p) < 0.0004) p = target;

    seq.draw(ctx, cw, ch, p, now / 1000, reduced);

    updateBeats(p);

    if (hudFrame) {
      const f = clamp(Math.round(p * (FRAME_COUNT - 1)) + 1, 1, FRAME_COUNT);
      const txt = `FR ${pad3(f)} / ${FRAME_COUNT} · EXPLODED ${String(
        Math.round(explodeAmount(p) * 100)
      ).padStart(3, "0")}%`;
      if (hudFrame.textContent !== txt) hudFrame.textContent = txt;
    }

    let idx = 0;
    for (let i = 0; i < thresholds.length; i++) if (p >= thresholds[i]) idx = i;
    if (idx !== chapter) {
      chapter = idx;
      opts.onChapter(idx);
    }

    if (!statusSent) {
      pctTick += dt;
      if (pctTick > 0.15) {
        pctTick = 0;
        opts.onStatus({ phase: "loading", pct: seq.pct, mode: "image" });
      }
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  function seekTo(fraction: number) {
    const span = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: section.offsetTop + clamp(fraction) * span,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}
