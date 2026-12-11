"use client";

import { useEffect, useRef, useState } from "react";
import { FlameTile, Tile, type TileSpec } from "@/components/Tile/Tile";
import styles from "./TilePanel.module.scss";

const FLAME_INDEX = 5;

const LAYOUT: TileSpec[] = [
  { shape: "quarter", turn: 0, ground: "white", figure: "violet" },
  { shape: "half", turn: 1, ground: "mist", figure: "deep" },
  { shape: "quarter", turn: 2, ground: "violet", figure: "white" },
  { shape: "ring", turn: 3, ground: "white", figure: "violet" },
  { shape: "half", turn: 0, ground: "deep", figure: "mist" },
  { shape: "quarter", turn: 0, ground: "deep", figure: "deep" }, // flame slot
  { shape: "ring", turn: 1, ground: "mist", figure: "violet" },
  { shape: "quarter", turn: 1, ground: "white", figure: "deep" },
  { shape: "ring", turn: 2, ground: "white", figure: "deep" },
  { shape: "quarter", turn: 3, ground: "mist", figure: "violet" },
  { shape: "half", turn: 2, ground: "violet", figure: "white" },
  { shape: "quarter", turn: 0, ground: "deep", figure: "mist" },
  { shape: "quarter", turn: 1, ground: "violet", figure: "white" },
  { shape: "ring", turn: 0, ground: "deep", figure: "mist" },
  { shape: "quarter", turn: 3, ground: "white", figure: "violet" },
  { shape: "half", turn: 3, ground: "mist", figure: "deep" },
];

const IDLE_MS = 2600;

export function TilePanel(): React.JSX.Element {
  // Extra quarter turns added on top of the layout; turns only accumulate so every move goes clockwise.
  const [extra, setExtra] = useState<number[]>(() => LAYOUT.map(() => 0));
  const panelRef = useRef<HTMLDivElement>(null);

  const turnTile = (index: number): void => {
    if (index === FLAME_INDEX) return;
    setExtra((prev) => prev.map((value, i) => (i === index ? value + 1 : value)));
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (panelRef.current) observer.observe(panelRef.current);

    const timer = window.setInterval(() => {
      if (!visible || document.hidden) return;
      let index = FLAME_INDEX;
      while (index === FLAME_INDEX) index = Math.floor(Math.random() * LAYOUT.length);
      turnTile(index);
    }, IDLE_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={panelRef} className={styles.panel} aria-hidden="true">
      {LAYOUT.map((spec, index) => (
        <div
          key={index}
          className={styles.cell}
          style={{ "--i": index } as React.CSSProperties}
          onPointerEnter={() => turnTile(index)}
        >
          {index === FLAME_INDEX ? (
            <FlameTile />
          ) : (
            <Tile {...spec} turn={spec.turn + extra[index]} />
          )}
        </div>
      ))}
    </div>
  );
}
