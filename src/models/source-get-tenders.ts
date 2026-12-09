import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** National (BZP) or EU (TED) notices. */
export const SourceGetTenders = {
  National: "national",
  Eu: "eu",
} as const;
export type SourceGetTenders = (typeof SourceGetTenders)[keyof typeof SourceGetTenders] | (string & {});

export const sourceGetTendersSchema: EnumSchema<SourceGetTenders> =
  s.enumOf<SourceGetTenders>(SourceGetTenders);
