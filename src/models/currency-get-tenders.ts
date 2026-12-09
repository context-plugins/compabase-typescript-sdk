import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Currency of value filters and returned values. */
export const CurrencyGetTenders = {
  Pln: "PLN",
  Usd: "USD",
  Eur: "EUR",
} as const;
export type CurrencyGetTenders = (typeof CurrencyGetTenders)[keyof typeof CurrencyGetTenders] | (string & {});

export const currencyGetTendersSchema: EnumSchema<CurrencyGetTenders> =
  s.enumOf<CurrencyGetTenders>(CurrencyGetTenders);
