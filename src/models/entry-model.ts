import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import { kindSchema, type Kind } from "./kind.js";
import { listKindSchema, type ListKind } from "./list-kind.js";
import { positionSchema, type Position } from "./position.js";

export type EntryModel = {
  source?: string;
  name?: string;
  /** Restrictive measures, Polish source text. Lettered items are separated by newlines. */
  measures?: string | null;
  /** Legal grounds, Polish source text. Paragraphs are separated by a blank line. */
  justification?: string | null;
  measuresI18N?: unknown;
  justificationI18N?: unknown;
  listedOn?: string | null;
  removedOn?: string | null;
  sourceUrl?: string | null;
  kind?: Kind;
  listKind?: ListKind;
  /** Sanctions programme, or the public function for PEP entries. */
  programme?: string | null;
  personName?: string | null;
  personSlug?: string | null;
  /** Role of the person in this company (KRS). */
  personRole?: string | null;
  /** Whether the role in this company is current. */
  personCurrent?: boolean;
  confidence?: Confidence;
  /** Public positions behind the PEP status (other than the role in this company). */
  positions?: Position[];
  soeRole?: unknown;
  /** The PEP status comes from the role in this company. */
  soeRoleHere?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryModelSchema: Schema<EntryModel> = s.object<EntryModel>(
  {
    source: s.optional(s.string()),
    name: s.optional(s.string()),
    measures: s.optionalNullable(s.string()),
    justification: s.optionalNullable(s.string()),
    measuresI18N: s.optional(s.unknown()),
    justificationI18N: s.optional(s.unknown()),
    listedOn: s.optionalNullable(s.dateOnly()),
    removedOn: s.optionalNullable(s.dateOnly()),
    sourceUrl: s.optionalNullable(s.string()),
    kind: s.optional(s.lazy(() => kindSchema)),
    listKind: s.optional(s.lazy(() => listKindSchema)),
    programme: s.optionalNullable(s.string()),
    personName: s.optionalNullable(s.string()),
    personSlug: s.optionalNullable(s.string()),
    personRole: s.optionalNullable(s.string()),
    personCurrent: s.optional(s.boolean()),
    confidence: s.optional(s.lazy(() => confidenceSchema)),
    positions: s.optional(s.array(s.lazy(() => positionSchema))),
    soeRole: s.optional(s.unknown()),
    soeRoleHere: s.optional(s.boolean()),
    _keysMap: {
      measuresI18N: "measures_i18n",
      justificationI18N: "justification_i18n",
      listedOn: "listed_on",
      removedOn: "removed_on",
      sourceUrl: "source_url",
      listKind: "list_kind",
      personName: "person_name",
      personSlug: "person_slug",
      personRole: "person_role",
      personCurrent: "person_current",
      soeRole: "soe_role",
      soeRoleHere: "soe_role_here",
    },
  },
  { additionalProperties: s.json() },
);
