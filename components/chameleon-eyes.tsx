"use client";

import { useEffect, useRef } from "react";

/**
 * Bukalemun maskotu — gözler fareyi (telefonda kaydırmayı / parmağı) takip eder.
 * Boştayken iki göz birbirinden bağımsız etrafa bakar, ara sıra göz kırpar.
 * Görsel: /brand/bukalemun.webp (göz bebekleri silinmiş kafa). Bebekler ve
 * göz kapakları burada SVG ile çizilir. "Az hareket" tercihinde gözler sabit kalır.
 */

// Görselin kendi koordinatları (bebek merkezleri, iç disk yarıçapı)
const W = 964;
const H = 1126;
const EYES = [
  { cx: 239, cy: 643, ease: 0.15 },
  { cx: 727, cy: 643, ease: 0.1 }, // biraz daha tembel: iki göz ayrı hareket eder
];
const DISC = 62;
const PUPIL = 33;
const MAX = DISC - PUPIL - 2;

export function ChameleonEyes({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const looks = Array.from(svg.querySelectorAll<SVGGElement>("[data-look]"));
    const lids = Array.from(svg.querySelectorAll<SVGRectElement>("[data-lid]"));
    const st = EYES.map(() => ({ x: 0, y: 0, tx: 0, ty: 0, wx: 0, wy: 0, until: 0 }));
    const touch = "ontouchstart" in window;

    let px = 0, py = 0, has = false, last = 0, raf = 0, alive = true;
    const toSvg = (x: number, y: number) => {
      const r = svg.getBoundingClientRect();
      return { x: ((x - r.left) / r.width) * W, y: ((y - r.top) / r.height) * H };
    };
    const set = (x: number, y: number) => {
      const p = toSvg(x, y);
      px = p.x; py = p.y; has = true; last = performance.now();
    };
    const onMove = (e: MouseEvent) => set(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) set(t.clientX, t.clientY); };
    const onScroll = () => {
      if (!touch) return;
      const r = svg.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      set(r.left + r.width * (0.1 + 0.8 * Math.sin(p * Math.PI)), r.top + r.height * (0.2 + p * 1.6));
    };
    const onLeave = () => { last = 0; };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    // Göz kırpma: bazen iki göz birlikte, bazen tek
    let blinkTimer = 0;
    const blink = () => {
      const which = Math.random() < 0.7 ? lids : [lids[Math.random() < 0.5 ? 0 : 1]];
      which.forEach((l) =>
        l.animate(
          [
            { transform: "scaleY(0)" },
            { transform: "scaleY(1)", offset: 0.45 },
            { transform: "scaleY(1)", offset: 0.55 },
            { transform: "scaleY(0)" },
          ],
          { duration: 220, easing: "ease-in-out" },
        ),
      );
      blinkTimer = window.setTimeout(blink, 2600 + Math.random() * 4200);
    };
    blinkTimer = window.setTimeout(blink, 1800);

    const tick = (now: number) => {
      if (!alive) return;
      const idle = !has || now - last > 2500;
      EYES.forEach((e, i) => {
        const s = st[i];
        if (idle) {
          if (now > s.until) {
            const a = Math.random() * Math.PI * 2, r = 0.35 + Math.random() * 0.65;
            s.wx = Math.cos(a) * r; s.wy = Math.sin(a) * r * 0.85;
            s.until = now + 800 + Math.random() * 2400;
          }
          s.tx = s.wx * MAX; s.ty = s.wy * MAX;
        } else {
          const dx = px - e.cx, dy = py - e.cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
          s.tx = (dx / d) * MAX * k; s.ty = (dy / d) * MAX * k; s.until = 0;
        }
        s.x += (s.tx - s.x) * e.ease;
        s.y += (s.ty - s.y) * e.ease;
        looks[i]?.setAttribute("transform", `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)})`);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(blinkTimer);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="WoodstoneStudio bukalemunu"
    >
      <defs>
        <clipPath id="ws-cham-disc">
          <circle r={DISC} />
        </clipPath>
        <linearGradient id="ws-cham-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E5A93" />
          <stop offset=".85" stopColor="#013A80" />
          <stop offset="1" stopColor="#2FD3D6" />
        </linearGradient>
      </defs>
      <image href="/brand/bukalemun.webp" x="0" y="0" width={W} height={H} />
      {EYES.map((e) => (
        <g key={e.cx} transform={`translate(${e.cx} ${e.cy})`}>
          <g clipPath="url(#ws-cham-disc)">
            <g data-look="">
              <circle r={PUPIL} fill="#03060C" />
            </g>
            <rect
              data-lid=""
              x={-DISC - 8}
              y={-DISC - 8}
              width={(DISC + 8) * 2}
              height={(DISC + 8) * 2}
              fill="url(#ws-cham-lid)"
              style={{ transformBox: "fill-box", transformOrigin: "50% 0%", transform: "scaleY(0)" }}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
