import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Language of the returned titles. */
export const LangGetNews = {
  Pl: "pl",
  En: "en",
  De: "de",
} as const;
export type LangGetNews = (typeof LangGetNews)[keyof typeof LangGetNews] | (string & {});

export const langGetNewsSchema: EnumSchema<LangGetNews> = s.enumOf<LangGetNews>(LangGetNews);
