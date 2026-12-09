import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Currency of amounts inside `insights` and `metric_summaries` (statement figures keep their
 * PLN/USD/EUR columns).
 */
export const CurrencyGetCompaniesKrsByKrsFinancialStatements = {
  Pln: "PLN",
  Usd: "USD",
  Eur: "EUR",
} as const;
export type CurrencyGetCompaniesKrsByKrsFinancialStatements =
  | (typeof CurrencyGetCompaniesKrsByKrsFinancialStatements)[keyof typeof CurrencyGetCompaniesKrsByKrsFinancialStatements]
  | (string & {});

export const currencyGetCompaniesKrsByKrsFinancialStatementsSchema: EnumSchema<CurrencyGetCompaniesKrsByKrsFinancialStatements> =
  s.enumOf<CurrencyGetCompaniesKrsByKrsFinancialStatements>(CurrencyGetCompaniesKrsByKrsFinancialStatements);
