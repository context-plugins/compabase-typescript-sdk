import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Language of summary, headlines and observations. */
export const LangVariantImzano = {
  Pl: "pl",
  En: "en",
  De: "de",
} as const;
export type LangVariantImzano = (typeof LangVariantImzano)[keyof typeof LangVariantImzano] | (string & {});

export const langVariantImzanoSchema: EnumSchema<LangVariantImzano> =
  s.enumOf<LangVariantImzano>(LangVariantImzano);
