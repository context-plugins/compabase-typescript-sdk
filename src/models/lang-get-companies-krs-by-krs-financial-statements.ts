import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Language of `insights` and `metric_summaries`. */
export const LangGetCompaniesKrsByKrsFinancialStatements = {
  Pl: "pl",
  En: "en",
  De: "de",
} as const;
export type LangGetCompaniesKrsByKrsFinancialStatements =
  | (typeof LangGetCompaniesKrsByKrsFinancialStatements)[keyof typeof LangGetCompaniesKrsByKrsFinancialStatements]
  | (string & {});

export const langGetCompaniesKrsByKrsFinancialStatementsSchema: EnumSchema<LangGetCompaniesKrsByKrsFinancialStatements> =
  s.enumOf<LangGetCompaniesKrsByKrsFinancialStatements>(LangGetCompaniesKrsByKrsFinancialStatements);
