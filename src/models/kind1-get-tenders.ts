import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contract type. */
export const Kind1GetTenders = {
  Supplies: "supplies",
  Services: "services",
  Works: "works",
} as const;
export type Kind1GetTenders = (typeof Kind1GetTenders)[keyof typeof Kind1GetTenders] | (string & {});

export const kind1GetTendersSchema: EnumSchema<Kind1GetTenders> = s.enumOf<Kind1GetTenders>(Kind1GetTenders);
