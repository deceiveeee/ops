// Both textures are minted at 960px. The reverse has each band pre-flipped
// so the Roman numerals read upright before its front turns towards us.
const size = 960;
const bands = 6;
const band = size / bands;
const radius = size / 2;
const tilt = 0.24;
const offsets = [-52, 61, -48, 49, -62, 52];

function smooth(t: number) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

function halfChord(y: number) {
  return Math.sqrt(Math.max(0, radius * radius - y * y));
}

// Project the cut edge from the circular boundary of each solid slice.
// The last three include part of the outer rim as well as the flat cut.
function edge(ctx: CanvasRenderingContext2D, row: number, cosine: number, depth: number, back: HTMLImageElement) {
  const bottom = (row + 1) * band - radius;
  const width = halfChord(bottom > 0 ? bottom - band : bottom);
  const y = (x: number) => (Math.min(bottom, halfChord(x)) - bottom + band / 2) * cosine;
  const steps = bottom > 0 ? 96 : 1;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const x = (2 * i / steps - 1) * width;
    ctx.lineTo(x, y(x) - depth / 2 - 0.5);
  }
  for (let i = steps; i >= 0; i--) {
    const x = (2 * i / steps - 1) * width;
    ctx.lineTo(x, y(x) + depth / 2 + 0.5);
  }
  ctx.closePath();
  ctx.save();
  ctx.clip();
  // A narrow strip of brushed brass is packed below the six enamel panels.
  const top = Math.min(y(0), y(width)) - depth / 2 - 1;
  const height = Math.abs(y(width) - y(0)) + depth + 2;
  ctx.drawImage(back, 0, size, size, 64, -radius, top, size, height);
  ctx.restore();
}

function draw(ctx: CanvasRenderingContext2D, face: HTMLImageElement, back: HTMLImageElement, progress: number, byClue: boolean) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.12 + smooth(progress) * 0.058);

  // At puzzle size, keep the unfinished silhouette legible between turns.
  const gap = (byClue ? 11 : 24) * (1 - smooth((progress - 0.32) / 0.68));
  for (let row = 0; row < bands; row++) {
    // In the game one and only one band turns per reveal. The cover
    // keeps its original stagger, where the six turns overlap.
    const phase = byClue ? smooth(progress * bands - row) : smooth((progress - row * 0.084) / 0.5);
    const angle = tilt + (1 - phase) * (byClue ? 2.41 : 2.18);
    const cosine = Math.cos(angle);
    const depth = 34 * Math.sin(angle);
    const front = cosine >= 0;
    const h = band * Math.abs(cosine);
    ctx.save();
    ctx.translate(offsets[row] * (byClue ? 0.48 : 1) * (1 - phase), (row - 2.5) * (band * Math.cos(tilt) + gap));
    edge(ctx, row, cosine, depth, back);
    ctx.globalAlpha = 0.66 + 0.34 * Math.abs(cosine);
    ctx.drawImage(front ? face : back, 0, row * band, size, band,
      -radius, ((front ? -depth : depth) - h) / 2, size, h);
    ctx.restore();
  }
  // Once all six pieces are flush, the continuous face covers the last hairlines.
  const joined = byClue ? 0.986 : 0.92;
  if (progress > joined) {
    ctx.globalAlpha = smooth((progress - joined) / (1 - joined));
    const height = size * Math.cos(tilt);
    ctx.drawImage(face, -radius, -(height + 34 * Math.sin(tilt)) / 2, size, height);
  }
  ctx.restore();
}

export function puzzleCoin(canvas: HTMLCanvasElement, mode: "scroll" | "clues" = "scroll") {
  const face = new Image();
  const back = new Image();
  let ready = false;
  let stopped = false;
  let progress = -1;

  function paint() {
    if (stopped) return;
    const ctx = canvas.getContext("2d");
    if (ctx && ready) {
      draw(ctx, face, back, progress, mode === "clues");
      canvas.toggleAttribute("data-painted", true);
    }
  }

  return {
    update(value: number) {
      if (progress === value) return;
      if (progress === -1) {
        face.src = "/brand/atlas/puzzle-face.webp";
        back.src = "/brand/atlas/puzzle-back.webp";
        Promise.all([face.decode(), back.decode()]).then(() => {
          ready = true;
          paint();
        }).catch(() => { /* The single minted face remains visible. */ });
      }
      progress = value;
      if (ready) paint();
    },
    dispose() {
      stopped = true;
      canvas.removeAttribute("data-painted");
      if (ready) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
