import styles from "./Tile.module.scss";

export type TileShape = "quarter" | "half" | "ring";
export type TileColor = "violet" | "deep" | "mist" | "white" | "lilac";

const HEX: Record<TileColor, string> = {
  violet: "#9903c2",
  deep: "#2f0265",
  mist: "#e9e5ee",
  white: "#ffffff",
  lilac: "#e3d4eb",
};

// Geometry in a 100x100 square; every shape touches the edges so neighbours join into longer curves.
const PATH: Record<TileShape, string> = {
  quarter: "M0 0H100A100 100 0 0 1 0 100Z",
  half: "M0 0A50 50 0 0 0 100 0Z",
  ring: "M0 100A100 100 0 0 1 100 0V50A50 50 0 0 0 50 100Z",
};

export interface TileSpec {
  shape: TileShape;
  turn: number; // quarter turns
  ground: TileColor;
  figure: TileColor;
}

interface TileProps extends TileSpec {
  className?: string;
}

export function Tile({ shape, turn, ground, figure, className = "" }: TileProps): React.JSX.Element {
  return (
    <svg
      className={`${styles.tile} ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ "--turn": `${turn * 90}deg` } as React.CSSProperties}
    >
      <rect width="100" height="100" fill={HEX[ground]} />
      <path d={PATH[shape]} fill={HEX[figure]} />
    </svg>
  );
}

/** The signed tile: the Forge flame, never rotated (brand rule). */
export function FlameTile({ className = "" }: { className?: string }): React.JSX.Element {
  return (
    <span className={`${styles.flame} ${className}`} aria-hidden="true">
      <span className={styles.flameMark} />
    </span>
  );
}
