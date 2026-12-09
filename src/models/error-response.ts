import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataVariantZsmzsgSchema, type DataVariantZsmzsg } from "./data-variant-zsmzsg.js";

export type ErrorResponse = {
  /** HTTP status code. */
  statusCode: number;
  /** HTTP status text. */
  statusMessage: string;
  /** Short error summary (same as statusMessage for most errors). */
  message: string;
  data?: DataVariantZsmzsg;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponseSchema: Schema<ErrorResponse> = s.object<ErrorResponse>(
  {
    statusCode: s.int(),
    statusMessage: s.string(),
    message: s.string(),
    data: s.optional(s.lazy(() => dataVariantZsmzsgSchema)),
  },
  { additionalProperties: s.json() },
);
