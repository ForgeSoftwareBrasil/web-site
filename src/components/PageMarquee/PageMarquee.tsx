"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./PageMarquee.module.scss";

// The Pampulha marquee as the page spine: from under the hero panel, down the right gutter,
// into the Process steps (whose own line carries it between the numbers), out again and into the final CTA.
// Desktop only: on narrow screens the gutters are too tight and only the Process line remains.

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Geometry {
  d: string;
  width: number;
  height: number;
  cta: Box;
}

const SWAY = 26; // px each side of the gutter line
const WAVE = 380; // px per half wave

function swayDown(x: number, y1: number, y2: number): string {
  const halves = Math.max(1, Math.round((y2 - y1) / WAVE));
  const step = (y2 - y1) / halves;
  let d = "";
  for (let i = 0; i < halves; i += 1) {
    const top = y1 + i * step;
    const bulge = i % 2 === 0 ? SWAY : -SWAY;
    d += ` C${x + bulge} ${top + step * 0.3} ${x + bulge} ${top + step * 0.7} ${x} ${top + step}`;
  }
  return d;
}

// Vertical-tangent S-curve between two points.
function sCurve(x1: number, y1: number, x2: number, y2: number): string {
  const mid = (y2 - y1) / 2;
  return ` C${x1} ${y1 + mid} ${x2} ${y2 - mid} ${x2} ${y2}`;
}

function measure(wrap: HTMLElement): Geometry | null {
  const base = wrap.getBoundingClientRect();
  const box = (selector: string): Box | null => {
    const el = wrap.querySelector(selector);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
  };

  const panel = box('[data-marquee="start"]');
  const steps = box('[data-marquee="steps"]');
  const firstNumber = box('[data-marquee="step"]');
  const process = box("#como-trabalhamos");
  const cta = box("#contato");
  const end = box('[data-marquee="end"]');
  if (!panel || !steps || !firstNumber || !process || !cta || !end) return null;

  const gutter = (panel.x + panel.w + base.width) / 2;
  const column = firstNumber.x + firstNumber.w / 2;
  const radius = firstNumber.h / 2;
  const startX = panel.x + panel.w / 2;
  const startY = panel.y + panel.h;
  const inGutter = startY + 140;
  const stepsOut = steps.y + steps.h - radius; // where the Process line ends
  const endX = end.x + end.w / 2;

  let d = `M${startX} ${startY}`;
  d += sCurve(startX, startY, gutter, inGutter);
  d += swayDown(gutter, inGutter, process.y);
  d += sCurve(gutter, process.y, column, firstNumber.y);
  // Leave the steps straight down the number column, turning only inside the section's bottom padding.
  const processEnd = process.y + process.h;
  const turn = Math.max(stepsOut, processEnd - 96);
  const back = processEnd + 48;
  d += ` M${column} ${stepsOut} L${column} ${turn}`;
  d += sCurve(column, turn, gutter, back);
  d += swayDown(gutter, back, cta.y);
  d += sCurve(gutter, cta.y, endX, end.y);

  return { d, width: base.width, height: base.height, cta };
}

export function PageMarquee(): React.JSX.Element | null {
  const svgRef = useRef<SVGSVGElement>(null);
  const fillRefs = useRef<SVGPathElement[]>([]);
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const wrap = svgRef.current?.parentElement;
    if (!wrap) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = (): void => setGeometry(desktop.matches ? measure(wrap) : null);

    update();
    const resize = new ResizeObserver(update);
    resize.observe(wrap);
    desktop.addEventListener("change", update);
    document.fonts?.ready.then(update);
    return () => {
      resize.disconnect();
      desktop.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const paths = fillRefs.current.filter(Boolean);
    const wrap = svgRef.current?.parentElement;
    if (!geometry || !paths.length || !wrap) return;

    const total = paths[0].getTotalLength();
    paths.forEach((p) => (p.style.strokeDasharray = `${total}`));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paths.forEach((p) => (p.style.strokeDashoffset = "0"));
      return;
    }

    // Length-by-depth table: the path only ever moves down, so y grows with length.
    const SAMPLES = 400;
    const table: { length: number; y: number }[] = [];
    for (let i = 0; i <= SAMPLES; i += 1) {
      const length = (total * i) / SAMPLES;
      table.push({ length, y: paths[0].getPointAtLength(length).y });
    }

    let frame = 0;
    const draw = (): void => {
      frame = 0;
      const reading = window.scrollY + window.innerHeight * 0.7 - (wrap.getBoundingClientRect().top + window.scrollY);
      let drawn = 0;
      for (const sample of table) {
        if (sample.y > reading) break;
        drawn = sample.length;
      }
      paths.forEach((p) => (p.style.strokeDashoffset = `${total - drawn}`));
    };
    const onScroll = (): void => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [geometry]);

  return (
    <svg
      ref={svgRef}
      className={styles.marquee}
      width={geometry?.width ?? 0}
      height={geometry?.height ?? 0}
      aria-hidden="true"
    >
      {geometry && (
        <>
          <defs>
            <clipPath id="marquee-cta">
              <rect x={0} y={geometry.cta.y} width={geometry.width} height={geometry.cta.h} />
            </clipPath>
          </defs>
          <path className={styles.track} d={geometry.d} />
          <path
            className={styles.fill}
            d={geometry.d}
            ref={(el) => {
              if (el) fillRefs.current[0] = el;
            }}
          />
          {/* On the brand gradient the line turns lilac so it stays visible */}
          <path
            className={styles.fillOnBrand}
            d={geometry.d}
            clipPath="url(#marquee-cta)"
            ref={(el) => {
              if (el) fillRefs.current[1] = el;
            }}
          />
        </>
      )}
    </svg>
  );
}
