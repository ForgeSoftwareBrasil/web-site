import type { TileSpec } from "@/components/Tile/Tile";

export interface Service {
  id: string;
  title: string;
  description: string;
  tile: TileSpec;
}

export interface Step {
  title: string;
  description: string;
}
