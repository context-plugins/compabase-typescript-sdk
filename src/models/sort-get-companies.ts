import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sort the result set by one column (default: completeness / revenue ranking). Rows without a value
 * in that column are excluded while sorting. Text columns (`name`, `nip`, `regon`, `city`,
 * `region`, `postal_code`) sort alphabetically; `registration_date` with `dir=desc` lists the
 * newest registrations first (future-dated register errors are skipped); `revenue_growth` with
 * `dir=desc` lists the fastest-growing companies (y/y revenue growth in %, latest vs previous
 * financial year from KRS statements; combine with `revenue_min` to skip small companies). Not
 * applied to free-text (`q`) or `keywords` searches, which keep relevance order.
 */
export const SortGetCompanies = {
  Revenue: "revenue",
  ProfitNet: "profit_net",
  EstimatedValue: "estimated_value",
  TotalAssets: "total_assets",
  OperatingCostsTotal: "operating_costs_total",
  FixedAssets: "fixed_assets",
  CurrentAssets: "current_assets",
  Equity: "equity",
  LiabilitiesAndProvisions: "liabilities_and_provisions",
  Capital: "capital",
  RegistrationDate: "registration_date",
  RevenueGrowth: "revenue_growth",
  Name: "name",
  Nip: "nip",
  Regon: "regon",
  City: "city",
  Region: "region",
  PostalCode: "postal_code",
} as const;
export type SortGetCompanies = (typeof SortGetCompanies)[keyof typeof SortGetCompanies] | (string & {});

export const sortGetCompaniesSchema: EnumSchema<SortGetCompanies> =
  s.enumOf<SortGetCompanies>(SortGetCompanies);
