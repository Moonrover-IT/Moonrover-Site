/**
 * Static starfield. Swap point: change or replace drawStarfield() to restyle the sky.
 * Star sizes are fixed in CSS px; a bigger screen gets more stars, never bigger ones.
 */

export interface StarfieldOptions {
  /** Canvas size in CSS px. */
  width: number;
  height: number;
  /** Stars per 10,000 CSS px². */
  density: number;
  /** CSS colors. Values starting with `--` are read from CSS custom properties. */
  colors: string[];
  /** Star radius range in CSS px. */
  minSize: number;
  maxSize: number;
  /** Same seed draws the same sky every load. */
  seed: number;
}

/** Small deterministic PRNG (mulberry32). */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draws the sky onto a context already scaled to CSS px. */
export function drawStarfield(ctx: CanvasRenderingContext2D, options: StarfieldOptions): void {
  const { width, height, density, colors, minSize, maxSize, seed } = options;
  const rand = rng(seed);
  const count = Math.round((density * width * height) / 10_000);

  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * height;
    // Bias toward small stars so a few bright ones stand out.
    const r = minSize + (maxSize - minSize) * rand() ** 3;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)] ?? '#fff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Safari caps canvas memory; keep the backing store under ~16.7M pixels. */
const MAX_BACKING_PIXELS = 16_777_216;

function resolveColor(value: string, el: Element): string {
  if (!value.startsWith('--')) return value;
  return getComputedStyle(el).getPropertyValue(value).trim() || '#fff';
}

/** Sizes the canvas to its CSS box, scales for devicePixelRatio, and draws. */
export function mountStarfield(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const data = canvas.dataset;
  const base = {
    density: Number(data.density ?? 1.2),
    colors: (data.colors ?? '--color-text').split(',').map((c) => resolveColor(c.trim(), canvas)),
    minSize: Number(data.minSize ?? 0.5),
    maxSize: Number(data.maxSize ?? 1.6),
    seed: Number(data.seed ?? 42),
  };

  let lastW = 0;
  let lastH = 0;

  const draw = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    // Mobile address bars change height by a few px on scroll; skip tiny changes.
    if (width === lastW && Math.abs(height - lastH) < 120) return;
    lastW = width;
    lastH = height;

    let dpr = window.devicePixelRatio || 1;
    const pixels = width * height * dpr * dpr;
    if (pixels > MAX_BACKING_PIXELS) dpr *= Math.sqrt(MAX_BACKING_PIXELS / pixels);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStarfield(ctx, { width, height, ...base });
  };

  let timer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(draw, 150);
  });
  draw();
}
