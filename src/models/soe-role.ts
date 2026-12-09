import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** For boards of state-owned companies, the board role behind the PEP status. */
export const SoeRole = {
  President: "president",
  Chair: "chair",
  Management: "management",
  Supervisory: "supervisory",
} as const;
export type SoeRole = (typeof SoeRole)[keyof typeof SoeRole] | (string & {});

export const soeRoleSchema: EnumSchema<SoeRole> = s.enumOf<SoeRole>(SoeRole);
