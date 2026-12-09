import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sort direction for `sort` (`asc` or `desc`, default `desc`). */
export const DirGetCompanies = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type DirGetCompanies = (typeof DirGetCompanies)[keyof typeof DirGetCompanies] | (string & {});

export const dirGetCompaniesSchema: EnumSchema<DirGetCompanies> = s.enumOf<DirGetCompanies>(DirGetCompanies);
