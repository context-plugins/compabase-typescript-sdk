import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Display/filter currency context for financial threshold filters. Allowed values: `PLN`, `USD`,
 * `EUR` (case-insensitive). Default is `PLN`. For `revenue_min` / `revenue_max`, the API applies
 * thresholds against: - `revenue_total` when `currency=PLN` - `revenue_total_usd` when
 * `currency=USD` - `revenue_total_eur` when `currency=EUR`
 */
export const CurrencyVariantThixfy = {
  Pln: "PLN",
  Usd: "USD",
  Eur: "EUR",
} as const;
export type CurrencyVariantThixfy =
  | (typeof CurrencyVariantThixfy)[keyof typeof CurrencyVariantThixfy]
  | (string & {});

export const currencyVariantThixfySchema: EnumSchema<CurrencyVariantThixfy> =
  s.enumOf<CurrencyVariantThixfy>(CurrencyVariantThixfy);
