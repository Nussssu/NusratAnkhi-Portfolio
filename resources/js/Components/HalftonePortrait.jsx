import { useEffect, useRef } from 'react';
import { useMotionPref } from '../lib/motion';

const SIZE = 560;
const CELL = 4;
// Square region of the photo to use: [x, y, size] as fractions of the image width/height.
const CROP = [0.21, 0.14, 0.62];

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hex = (v) => { const h = v.trim().replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };

export default function HalftonePortrait({ src, text, alt }) {
    const ref = useRef(null);
    const { on } = useMotionPref();

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = SIZE * dpr;
        canvas.height = SIZE * dpr;
        ctx.scale(dpr, dpr);

        const cols = Math.floor(SIZE / CELL);
        const img = new Image();
        let cells = [];
        let raf = 0;
        let progress = 0;
        let dead = false;

        const colors = () => {
            const cs = getComputedStyle(document.documentElement);
            return { ink: hex(cs.getPropertyValue('--ink')), accent: hex(cs.getPropertyValue('--accent')) };
        };

        const draw = (p) => {
            const { ink, accent } = colors();
            const isDark = document.documentElement.classList.contains('dark');
            ctx.clearRect(0, 0, SIZE, SIZE);
            for (const c of cells) {
                const local = Math.min(1, Math.max(0, p * 1.7 - c.d * 0.7));
                const tone = src ? (isDark ? c.v : 1 - c.v) : 1;
                const r = CELL * 0.54 * (0.05 + 0.95 * tone) * c.m * (1 - Math.pow(1 - local, 3));
                if (r < 0.15) continue;
                const k = c.warm;
                ctx.fillStyle = `rgb(${Math.round(ink[0] + (accent[0] - ink[0]) * k)},${Math.round(ink[1] + (accent[1] - ink[1]) * k)},${Math.round(ink[2] + (accent[2] - ink[2]) * k)})`;
                ctx.beginPath();
                ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const build = () => {
            const off = document.createElement('canvas');
            off.width = cols; off.height = cols;
            const octx = off.getContext('2d', { willReadFrequently: true });
            if (src) {
                const [fx, fy, fs] = CROP;
                const s = Math.min(img.width, img.height) * fs;
                octx.drawImage(img, img.width * fx, img.height * fy, s, s, 0, 0, cols, cols);
            } else {
                octx.fillStyle = '#fff';
                octx.font = `italic ${Math.round(cols * 0.78)}px "Instrument Serif", serif`;
                octx.textAlign = 'center';
                octx.textBaseline = 'middle';
                octx.fillText(text, cols / 2, cols * 0.52);
            }
            const px = octx.getImageData(0, 0, cols, cols).data;
            cells = [];
            for (let j = 0; j < cols; j++) {
                for (let i = 0; i < cols; i++) {
                    const o = (j * cols + i) * 4;
                    const r = px[o], g = px[o + 1], bl = px[o + 2], al = px[o + 3] / 255;
                    if (al < 0.25) continue;
                    const lum = (0.299 * r + 0.587 * g + 0.114 * bl) / 255;
                    const dx = (i / cols - 0.5) / 0.5, dy = (j / cols - 0.5) / 0.5;
                    const fadeBottom = 1 - smooth(0.78, 1, j / cols);
                    const m = al * fadeBottom;
                    const v = Math.pow(Math.min(1, Math.max(0, (lum - 0.1) / 0.7)), 0.65);
                    const rad = 0;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const warm = smooth(0.45, 1.05, (i / cols) * 0.8 + (1 - j / cols) * 0.3) * 0.95;
                    cells.push({ x: i * CELL + CELL / 2, y: j * CELL + CELL / 2, v, m, warm, d: dist });
                }
            }
            if (on) {
                const t0 = performance.now();
                const step = (t) => {
                    if (dead) return;
                    progress = Math.min(1, (t - t0) / 1600);
                    draw(progress);
                    if (progress < 1) raf = requestAnimationFrame(step);
                };
                raf = requestAnimationFrame(step);
            } else {
                progress = 1;
                draw(1);
            }
        };

        if (src) {
            img.onload = build;
            img.src = src;
        } else {
            (document.fonts?.load('italic 100px "Instrument Serif"') ?? Promise.resolve()).catch(() => {}).then(() => { if (!dead) build(); });
        }

        const mo = new MutationObserver(() => { if (progress === 1) draw(1); });
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

        return () => { dead = true; cancelAnimationFrame(raf); mo.disconnect(); };
    }, [src, text, on]);

    return <canvas ref={ref} role="img" aria-label={alt} className="h-full w-full" />;
}
