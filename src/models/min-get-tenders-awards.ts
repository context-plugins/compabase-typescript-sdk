import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Minimum contract value in PLN (default 1000000). */
export const MinGetTendersAwards = {
  _0: 0,
  _100000: 100000,
  _1000000: 1000000,
  _5000000: 5000000,
  _10000000: 10000000,
} as const;
export type MinGetTendersAwards =
  | (typeof MinGetTendersAwards)[keyof typeof MinGetTendersAwards]
  | (number & {});

export const minGetTendersAwardsSchema: EnumSchema<MinGetTendersAwards> =
  s.enumOf<MinGetTendersAwards>(MinGetTendersAwards);
