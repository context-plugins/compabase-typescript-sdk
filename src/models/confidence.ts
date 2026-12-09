import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `confirmed` = PESEL or full birth date, `likely` = name and birth year. Name-only matches are not
 * published.
 */
export const Confidence = {
  Confirmed: "confirmed",
  Likely: "likely",
} as const;
export type Confidence = (typeof Confidence)[keyof typeof Confidence] | (string & {});

export const confidenceSchema: EnumSchema<Confidence> = s.enumOf<Confidence>(Confidence);
