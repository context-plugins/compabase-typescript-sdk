import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Language of `company_summary`, `companyNiche` and of translated labels (default pl for
 * `company_summary`, en for `companyNiche` and labels). When the description is missing in that
 * language, `company_summary` falls back to en, pl, de.
 */
export const LangGetCompaniesKrsByKrs = {
  Pl: "pl",
  En: "en",
  De: "de",
} as const;
export type LangGetCompaniesKrsByKrs =
  | (typeof LangGetCompaniesKrsByKrs)[keyof typeof LangGetCompaniesKrsByKrs]
  | (string & {});

export const langGetCompaniesKrsByKrsSchema: EnumSchema<LangGetCompaniesKrsByKrs> =
  s.enumOf<LangGetCompaniesKrsByKrs>(LangGetCompaniesKrsByKrs);
