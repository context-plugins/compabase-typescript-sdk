import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Page size. */
export const LimitGetTenders = {
  _6: 6,
  _20: 20,
} as const;
export type LimitGetTenders = (typeof LimitGetTenders)[keyof typeof LimitGetTenders] | (number & {});

export const limitGetTendersSchema: EnumSchema<LimitGetTenders> = s.enumOf<LimitGetTenders>(LimitGetTenders);
