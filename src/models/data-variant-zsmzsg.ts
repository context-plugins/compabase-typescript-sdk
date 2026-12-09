import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDataSchema, type ErrorData } from "./error-data.js";

export type DataVariantZsmzsg = {
  /** Human-readable message (used by 401 responses). */
  message?: string;
  error?: ErrorData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataVariantZsmzsgSchema: Schema<DataVariantZsmzsg> = s.object<DataVariantZsmzsg>(
  {
    message: s.optional(s.string()),
    error: s.optional(s.lazy(() => errorDataSchema)),
  },
  { additionalProperties: s.json() },
);
