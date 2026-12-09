<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tenders — operations

Accessor: `client.tenders` · Source: `src/resources/tenders.ts` · 2 operations · Request and error types: namespace `Tenders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `compabase`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTenders

- **Signature**: `getTenders(request?: Tenders.GetTendersRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tenders.GetTendersError>`
- **Wire**: `GET /tenders`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Tenders.GetTendersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tenders.GetTendersRequest` (12):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `status` | `query` | — | `StatusGetTenders` | no |
| `industry` | `query` | — | `string` | no |
| `source` | `query` | — | `SourceGetTenders` | no |
| `region` | `query` | — | `string` | no |
| `city` | `query` | — | `string` | no |
| `postal` | `query` | — | `string` | no |
| `kind` | `query` | — | `Kind1GetTenders` | no |
| `valueMin` | `query` | `value_min` | `number` | no |
| `valueMax` | `query` | `value_max` | `number` | no |
| `currency` | `query` | — | `CurrencyGetTenders` | no |
| `limit` | `query` | — | `LimitGetTenders` | no |
| `offset` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusGetTenders` | `statusGetTendersSchema` | `src/models/status-get-tenders.ts` |
| `SourceGetTenders` | `sourceGetTendersSchema` | `src/models/source-get-tenders.ts` |
| `Kind1GetTenders` | `kind1GetTendersSchema` | `src/models/kind1-get-tenders.ts` |
| `CurrencyGetTenders` | `currencyGetTendersSchema` | `src/models/currency-get-tenders.ts` |
| `LimitGetTenders` | `limitGetTendersSchema` | `src/models/limit-get-tenders.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getTendersAwards

- **Signature**: `getTendersAwards(request?: Tenders.GetTendersAwardsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tenders.GetTendersAwardsError>`
- **Wire**: `GET /tenders/awards`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Tenders.GetTendersAwardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tenders.GetTendersAwardsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `industry` | `query` | `IndustryGetTendersAwards` | no |
| `min` | `query` | `MinGetTendersAwards` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndustryGetTendersAwards` | `industryGetTendersAwardsSchema` | `src/models/industry-get-tenders-awards.ts` |
| `MinGetTendersAwards` | `minGetTendersAwardsSchema` | `src/models/min-get-tenders-awards.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

