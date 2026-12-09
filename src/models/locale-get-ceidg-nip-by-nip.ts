import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Language for PKD labels and `companySummary` (one locale key in the response). */
export const LocaleGetCeidgNipByNip = {
  Pl: "pl",
  En: "en",
  De: "de",
} as const;
export type LocaleGetCeidgNipByNip =
  | (typeof LocaleGetCeidgNipByNip)[keyof typeof LocaleGetCeidgNipByNip]
  | (string & {});

export const localeGetCeidgNipByNipSchema: EnumSchema<LocaleGetCeidgNipByNip> =
  s.enumOf<LocaleGetCeidgNipByNip>(LocaleGetCeidgNipByNip);
