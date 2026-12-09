import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Industry filter. */
export const IndustryGetTendersAwards = {
  It: "it",
  Construction: "construction",
  Medicine: "medicine",
} as const;
export type IndustryGetTendersAwards =
  | (typeof IndustryGetTendersAwards)[keyof typeof IndustryGetTendersAwards]
  | (string & {});

export const industryGetTendersAwardsSchema: EnumSchema<IndustryGetTendersAwards> =
  s.enumOf<IndustryGetTendersAwards>(IndustryGetTendersAwards);
