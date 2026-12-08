import type { VisualKind } from '../data/projects';

const WIDTH = 1024;
const HEIGHT = 640;

function addFilmGrain(ctx: CanvasRenderingContext2D, amount: number) {
  const imgData = ctx.getImageData(0, 0, WIDTH, HEIGHT);
  const d = imgData.data;
  // Deterministic fast LCG grain so renders stay consistent and crisp
  let seed = 1337;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = ((seed >>> 24) / 255 - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);
}

function drawRadialGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  stops: Array<[number, string]>
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  for (const [offset, color] of stops) {
    g.addColorStop(offset, color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

export function renderCoverToCanvas(
  canvas: HTMLCanvasElement,
  kind: VisualKind,
  title: string,
  subtitle: string,
  theme: 'dark' | 'light' = 'dark'
): void {
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  if (kind === 'hebra') {
    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, '#091516');
    bg.addColorStop(0.55, '#102424');
    bg.addColorStop(1, '#060a0b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    drawRadialGlow(ctx, WIDTH * 0.56, HEIGHT * 0.48, 340, [
      [0, 'rgba(182, 224, 198, 0.42)'],
      [0.35, 'rgba(72, 130, 118, 0.22)'],
      [1, 'rgba(6, 10, 11, 0)'],
    ]);
    drawRadialGlow(ctx, WIDTH * 0.28, HEIGHT * 0.72, 260, [
      [0, 'rgba(208, 178, 132, 0.14)'],
      [1, 'rgba(6, 10, 11, 0)'],
    ]);

    // Soft organic shadow silhouettes
    ctx.save();
    ctx.filter = 'blur(18px)';
    ctx.fillStyle = 'rgba(4, 9, 9, 0.58)';
    ctx.beginPath();
    ctx.ellipse(WIDTH * 0.18, HEIGHT * 0.55, 130, 310, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(WIDTH * 0.88, HEIGHT * 0.42, 160, 290, -0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle organic spore sphere
    ctx.save();
    ctx.filter = 'blur(2px)';
    drawRadialGlow(ctx, WIDTH * 0.54, HEIGHT * 0.48, 86, [
      [0, 'rgba(244, 246, 238, 0.75)'],
      [0.55, 'rgba(148, 198, 178, 0.28)'],
      [1, 'rgba(148, 198, 178, 0)'],
    ]);
    ctx.restore();
  } else if (kind === 'mile') {
    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, '#dbd6cc');
    bg.addColorStop(0.5, '#c8c0b3');
    bg.addColorStop(1, '#9c9385');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Dramatic diagonal window shaft of light
    ctx.save();
    ctx.filter = 'blur(24px)';
    ctx.fillStyle = 'rgba(252, 249, 242, 0.52)';
    ctx.beginPath();
    ctx.moveTo(WIDTH * 0.18, 0);
    ctx.lineTo(WIDTH * 0.56, 0);
    ctx.lineTo(WIDTH * 0.82, HEIGHT);
    ctx.lineTo(WIDTH * 0.44, HEIGHT);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Soft editorial silhouette block
    ctx.save();
    ctx.filter = 'blur(8px)';
    ctx.fillStyle = 'rgba(26, 23, 20, 0.68)';
    ctx.fillRect(WIDTH * 0.36, HEIGHT * 0.16, WIDTH * 0.28, HEIGHT * 0.68);
    ctx.restore();

    ctx.fillStyle = 'rgba(245, 242, 235, 0.85)';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText('EDITORIAL // ARCHIVE', WIDTH * 0.38, HEIGHT * 0.22);
  } else if (kind === 'diagonalfit') {
    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, '#16171a');
    bg.addColorStop(0.6, '#23252a');
    bg.addColorStop(1, '#0d0e10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    drawRadialGlow(ctx, WIDTH * 0.72, HEIGHT * 0.28, 380, [
      [0, 'rgba(235, 226, 205, 0.28)'],
      [0.5, 'rgba(180, 172, 155, 0.08)'],
      [1, 'rgba(13, 14, 16, 0)'],
    ]);

    // Kinetic architectural cadence bars
    ctx.save();
    ctx.translate(WIDTH * 0.5, HEIGHT * 0.5);
    ctx.rotate(-0.22);
    for (let i = -3; i <= 3; i++) {
      const alpha = 0.08 + (3 - Math.abs(i)) * 0.07;
      ctx.fillStyle = `rgba(243, 243, 239, ${alpha})`;
      ctx.fillRect(i * 68 - 18, -220, 28, 440);
    }
    ctx.restore();
  } else if (kind === 'prisma') {
    ctx.fillStyle = '#060709';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Incoming optical white beam
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.strokeStyle = 'rgba(248, 248, 245, 0.78)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, HEIGHT * 0.58);
    ctx.lineTo(WIDTH * 0.44, HEIGHT * 0.48);
    ctx.stroke();
    ctx.restore();

    // Spectral dispersion mist exiting the prism
    ctx.save();
    ctx.filter = 'blur(26px)';
    const fan = [
      ['rgba(130, 215, 255, 0.42)', 0.22],
      ['rgba(215, 245, 220, 0.35)', 0.44],
      ['rgba(255, 168, 198, 0.36)', 0.68],
    ] as const;
    for (const [col, yFrac] of fan) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 42;
      ctx.beginPath();
      ctx.moveTo(WIDTH * 0.53, HEIGHT * 0.49);
      ctx.lineTo(WIDTH, HEIGHT * yFrac);
      ctx.stroke();
    }
    ctx.restore();

    // Translucent glass prism
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(WIDTH * 0.49, HEIGHT * 0.2);
    ctx.lineTo(WIDTH * 0.62, HEIGHT * 0.76);
    ctx.lineTo(WIDTH * 0.36, HEIGHT * 0.76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'nubes') {
    const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    bg.addColorStop(0, '#1b2636');
    bg.addColorStop(0.55, '#59687a');
    bg.addColorStop(1, '#c8b8a8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Painterly layered cloud billows
    const puffs = [
      [0.24, 0.56, 175, 'rgba(244, 241, 236, 0.48)'],
      [0.44, 0.48, 220, 'rgba(248, 246, 242, 0.58)'],
      [0.68, 0.54, 195, 'rgba(238, 234, 228, 0.48)'],
      [0.54, 0.66, 230, 'rgba(210, 206, 202, 0.42)'],
    ] as const;
    for (const [x, y, r, col] of puffs) {
      drawRadialGlow(ctx, WIDTH * x, HEIGHT * y, r, [
        [0, col],
        [0.65, col.replace(/[\d.]+\)$/, '0.18)')],
        [1, 'rgba(255,255,255,0)'],
      ]);
    }
  } else if (kind === 'agua') {
    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, '#081217');
    bg.addColorStop(0.5, '#0f222b');
    bg.addColorStop(1, '#070c10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    drawRadialGlow(ctx, WIDTH * 0.5, HEIGHT * 0.5, 360, [
      [0, 'rgba(195, 228, 238, 0.24)'],
      [0.45, 'rgba(110, 170, 190, 0.14)'],
      [1, 'rgba(7, 12, 16, 0)'],
    ]);

    ctx.save();
    ctx.filter = 'blur(3px)';
    for (const r of [64, 126, 196, 274]) {
      ctx.strokeStyle = `rgba(225, 240, 245, ${0.28 - r * 0.0007})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(WIDTH * 0.5, HEIGHT * 0.52, r * 1.45, r * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // martez — sterling silver & warm obsidian studio light
    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, '#191817');
    bg.addColorStop(0.5, '#2b2926');
    bg.addColorStop(1, '#11100f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    drawRadialGlow(ctx, WIDTH * 0.42, HEIGHT * 0.46, 320, [
      [0, 'rgba(232, 230, 224, 0.22)'],
      [0.6, 'rgba(180, 175, 166, 0.08)'],
      [1, 'rgba(17, 16, 15, 0)'],
    ]);

    // Soft metallic emblem
    ctx.save();
    ctx.strokeStyle = 'rgba(240, 238, 232, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(WIDTH * 0.5, HEIGHT * 0.24);
    ctx.lineTo(WIDTH * 0.59, HEIGHT * 0.5);
    ctx.lineTo(WIDTH * 0.5, HEIGHT * 0.76);
    ctx.lineTo(WIDTH * 0.41, HEIGHT * 0.5);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = 'rgba(240, 238, 232, 0.78)';
    ctx.font = '600 28px "Syne", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MT', WIDTH * 0.5, HEIGHT * 0.5);
    ctx.restore();
  }

  // Subtle top/bottom editorial shadow for depth
  const edge = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  edge.addColorStop(0, theme === 'light' ? 'rgba(20,20,20,0.08)' : 'rgba(4,6,7,0.34)');
  edge.addColorStop(0.35, 'rgba(0,0,0,0)');
  edge.addColorStop(0.7, 'rgba(0,0,0,0)');
  edge.addColorStop(1, theme === 'light' ? 'rgba(20,20,20,0.18)' : 'rgba(4,6,7,0.68)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle corner caption baked softly into the image frame for quiet context
  ctx.save();
  ctx.fillStyle = kind === 'mile' || kind === 'nubes' ? 'rgba(20,20,20,0.58)' : 'rgba(243,243,239,0.56)';
  ctx.font = '400 13px "IBM Plex Mono", monospace';
  ctx.fillText(subtitle.toUpperCase(), 36, HEIGHT - 34);
  ctx.fillStyle = kind === 'mile' || kind === 'nubes' ? 'rgba(20,20,20,0.82)' : 'rgba(243,243,239,0.86)';
  ctx.font = '600 18px "Syne", sans-serif';
  ctx.fillText(title, 36, HEIGHT - 58);
  ctx.restore();

  addFilmGrain(ctx, 18);
}

export function createCoverCanvas(
  kind: VisualKind,
  title: string,
  subtitle: string,
  theme: 'dark' | 'light' = 'dark'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  renderCoverToCanvas(canvas, kind, title, subtitle, theme);
  return canvas;
}
