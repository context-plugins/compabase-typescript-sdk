import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ListKind = {
  Sanctions: "sanctions",
  Pep: "pep",
} as const;
export type ListKind = (typeof ListKind)[keyof typeof ListKind] | (string & {});

export const listKindSchema: EnumSchema<ListKind> = s.enumOf<ListKind>(ListKind);
