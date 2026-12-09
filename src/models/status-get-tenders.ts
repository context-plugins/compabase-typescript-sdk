import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Open tenders or awarded contracts. */
export const StatusGetTenders = {
  Open: "open",
  Awarded: "awarded",
} as const;
export type StatusGetTenders = (typeof StatusGetTenders)[keyof typeof StatusGetTenders] | (string & {});

export const statusGetTendersSchema: EnumSchema<StatusGetTenders> =
  s.enumOf<StatusGetTenders>(StatusGetTenders);
