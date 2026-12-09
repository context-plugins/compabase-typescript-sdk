import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Position = {
  title?: string;
  start?: string | null;
  end?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSchema: Schema<Position> = s.object<Position>(
  {
    title: s.optional(s.string()),
    start: s.optionalNullable(s.dateOnly()),
    end: s.optionalNullable(s.dateOnly()),
  },
  { additionalProperties: s.json() },
);
