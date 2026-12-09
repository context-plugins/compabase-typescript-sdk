import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `person` = a person linked to the company (board, proxy, owner, beneficial owner). */
export const Kind = {
  Entity: "entity",
  Person: "person",
} as const;
export type Kind = (typeof Kind)[keyof typeof Kind] | (string & {});

export const kindSchema: EnumSchema<Kind> = s.enumOf<Kind>(Kind);
