<!-- Generated file — do not edit; regenerated with the SDK. -->

# Registers — operations

Accessor: `client.registers` · Source: `src/resources/registers.ts` · 35 operations · Request and error types: namespace `Registers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `compabase`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCeidgNipByNipFacilities

- **Signature**: `getCeidgNipByNipFacilities(request: Registers.GetCeidgNipByNipFacilitiesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipFacilitiesError>`
- **Wire**: `GET /ceidg/nip/{nip}/facilities`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipFacilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipFacilitiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nip` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCeidgNipByNipMarketEnvironment

- **Signature**: `getCeidgNipByNipMarketEnvironment(request: Registers.GetCeidgNipByNipMarketEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipMarketEnvironmentError>`
- **Wire**: `GET /ceidg/nip/{nip}/market-environment`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipMarketEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipMarketEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nip` | `path` | `string` | yes |
| `lang` | `query` | `LangVariantImzano` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LangVariantImzano` | `langVariantImzanoSchema` | `src/models/lang-variant-imzano.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCeidgNipByNipNfzQueues

- **Signature**: `getCeidgNipByNipNfzQueues(request: Registers.GetCeidgNipByNipNfzQueuesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipNfzQueuesError>`
- **Wire**: `GET /ceidg/nip/{nip}/nfz-queues`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipNfzQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipNfzQueuesRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `nip` | `path` | `string` | yes | — |
| `service` | `query` | `string` | no | — |
| `town` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `50` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCeidgNipByNipProcurementCounterparties

- **Signature**: `getCeidgNipByNipProcurementCounterparties(request: Registers.GetCeidgNipByNipProcurementCounterpartiesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipProcurementCounterpartiesError>`
- **Wire**: `GET /ceidg/nip/{nip}/procurement-counterparties`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipProcurementCounterpartiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipProcurementCounterpartiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nip` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCeidgNipByNipTransportLicenses

- **Signature**: `getCeidgNipByNipTransportLicenses(request: Registers.GetCeidgNipByNipTransportLicensesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipTransportLicensesError>`
- **Wire**: `GET /ceidg/nip/{nip}/transport-licenses`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipTransportLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipTransportLicensesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nip` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCeidgNipByNipWebsiteFacts

- **Signature**: `getCeidgNipByNipWebsiteFacts(request: Registers.GetCeidgNipByNipWebsiteFactsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipWebsiteFactsError>`
- **Wire**: `GET /ceidg/nip/{nip}/website-facts`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCeidgNipByNipWebsiteFactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCeidgNipByNipWebsiteFactsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nip` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsArticles

- **Signature**: `getCompaniesKrsByKrsArticles(request: Registers.GetCompaniesKrsByKrsArticlesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /companies/krs/{krs}/articles`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Registers.GetCompaniesKrsByKrsArticlesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

### getCompaniesKrsByKrsBeneficiaries

- **Signature**: `getCompaniesKrsByKrsBeneficiaries(request: Registers.GetCompaniesKrsByKrsBeneficiariesRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsBeneficiariesError>`
- **Wire**: `GET /companies/krs/{krs}/beneficiaries`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsBeneficiariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsBeneficiariesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsCorporateTax

- **Signature**: `getCompaniesKrsByKrsCorporateTax(request: Registers.GetCompaniesKrsByKrsCorporateTaxRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsCorporateTaxError>`
- **Wire**: `GET /companies/krs/{krs}/corporate-tax`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsCorporateTaxError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsCorporateTaxRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsCourtGazette

- **Signature**: `getCompaniesKrsByKrsCourtGazette(request: Registers.GetCompaniesKrsByKrsCourtGazetteRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsCourtGazetteError>`
- **Wire**: `GET /companies/krs/{krs}/court-gazette`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsCourtGazetteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsCourtGazetteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsEnergyLicenses

- **Signature**: `getCompaniesKrsByKrsEnergyLicenses(request: Registers.GetCompaniesKrsByKrsEnergyLicensesRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEnergyLicensesError>`
- **Wire**: `GET /companies/krs/{krs}/energy-licenses`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsEnergyLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsEnergyLicensesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsEuFunds

- **Signature**: `getCompaniesKrsByKrsEuFunds(request: Registers.GetCompaniesKrsByKrsEuFundsRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEuFundsError>`
- **Wire**: `GET /companies/krs/{krs}/eu-funds`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsEuFundsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsEuFundsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsEuGrants

- **Signature**: `getCompaniesKrsByKrsEuGrants(request: Registers.GetCompaniesKrsByKrsEuGrantsRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEuGrantsError>`
- **Wire**: `GET /companies/krs/{krs}/eu-grants`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsEuGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsEuGrantsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsFacilities

- **Signature**: `getCompaniesKrsByKrsFacilities(request: Registers.GetCompaniesKrsByKrsFacilitiesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsFacilitiesError>`
- **Wire**: `GET /companies/krs/{krs}/facilities`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsFacilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsFacilitiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsFilingTimeliness

- **Signature**: `getCompaniesKrsByKrsFilingTimeliness(request: Registers.GetCompaniesKrsByKrsFilingTimelinessRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsFilingTimelinessError>`
- **Wire**: `GET /companies/krs/{krs}/filing-timeliness`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsFilingTimelinessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsFilingTimelinessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsFinancialLicenses

- **Signature**: `getCompaniesKrsByKrsFinancialLicenses(request: Registers.GetCompaniesKrsByKrsFinancialLicensesRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsFinancialLicensesError>`
- **Wire**: `GET /companies/krs/{krs}/financial-licenses`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsFinancialLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsFinancialLicensesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsGpw

- **Signature**: `getCompaniesKrsByKrsGpw(request: Registers.GetCompaniesKrsByKrsGpwRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsGpwError>`
- **Wire**: `GET /companies/krs/{krs}/gpw`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsGpwError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsGpwRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `krs` | `path` | — | `string` | yes | — |
| `include` | `query` | — | `string` | no | — |
| `seriesLimit` | `query` | `series_limit` | `number` | no | `250` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsInsolvency

- **Signature**: `getCompaniesKrsByKrsInsolvency(request: Registers.GetCompaniesKrsByKrsInsolvencyRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsInsolvencyError>`
- **Wire**: `GET /companies/krs/{krs}/insolvency`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsInsolvencyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsInsolvencyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsMarketEnvironment

- **Signature**: `getCompaniesKrsByKrsMarketEnvironment(request: Registers.GetCompaniesKrsByKrsMarketEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsMarketEnvironmentError>`
- **Wire**: `GET /companies/krs/{krs}/market-environment`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsMarketEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsMarketEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |
| `lang` | `query` | `LangVariantImzano` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LangVariantImzano` | `langVariantImzanoSchema` | `src/models/lang-variant-imzano.ts` |

### getCompaniesKrsByKrsNfzContracts

- **Signature**: `getCompaniesKrsByKrsNfzContracts(request: Registers.GetCompaniesKrsByKrsNfzContractsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsNfzContractsError>`
- **Wire**: `GET /companies/krs/{krs}/nfz-contracts`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsNfzContractsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsNfzContractsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsNfzQueues

- **Signature**: `getCompaniesKrsByKrsNfzQueues(request: Registers.GetCompaniesKrsByKrsNfzQueuesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsNfzQueuesError>`
- **Wire**: `GET /companies/krs/{krs}/nfz-queues`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsNfzQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsNfzQueuesRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `krs` | `path` | `string` | yes | — |
| `service` | `query` | `string` | no | — |
| `town` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `50` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsProcurementCounterparties

- **Signature**: `getCompaniesKrsByKrsProcurementCounterparties(request: Registers.GetCompaniesKrsByKrsProcurementCounterpartiesRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsProcurementCounterpartiesError>`
- **Wire**: `GET /companies/krs/{krs}/procurement-counterparties`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsProcurementCounterpartiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsProcurementCounterpartiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsProcurementDisputes

- **Signature**: `getCompaniesKrsByKrsProcurementDisputes(request: Registers.GetCompaniesKrsByKrsProcurementDisputesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /companies/krs/{krs}/procurement-disputes`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Registers.GetCompaniesKrsByKrsProcurementDisputesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

### getCompaniesKrsByKrsPublicAid

- **Signature**: `getCompaniesKrsByKrsPublicAid(request: Registers.GetCompaniesKrsByKrsPublicAidRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsPublicAidError>`
- **Wire**: `GET /companies/krs/{krs}/public-aid`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsPublicAidError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsPublicAidRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsPublicBenefit

- **Signature**: `getCompaniesKrsByKrsPublicBenefit(request: Registers.GetCompaniesKrsByKrsPublicBenefitRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsPublicBenefitError>`
- **Wire**: `GET /companies/krs/{krs}/public-benefit`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsPublicBenefitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsPublicBenefitRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsPublicContracts

- **Signature**: `getCompaniesKrsByKrsPublicContracts(request: Registers.GetCompaniesKrsByKrsPublicContractsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /companies/krs/{krs}/public-contracts`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Registers.GetCompaniesKrsByKrsPublicContractsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

### getCompaniesKrsByKrsRailPunctuality

- **Signature**: `getCompaniesKrsByKrsRailPunctuality(request: Registers.GetCompaniesKrsByKrsRailPunctualityRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /companies/krs/{krs}/rail-punctuality`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Registers.GetCompaniesKrsByKrsRailPunctualityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

### getCompaniesKrsByKrsRealEstate

- **Signature**: `getCompaniesKrsByKrsRealEstate(request: Registers.GetCompaniesKrsByKrsRealEstateRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsRealEstateError>`
- **Wire**: `GET /companies/krs/{krs}/real-estate`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsRealEstateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsRealEstateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsSanctions

- **Signature**: `getCompaniesKrsByKrsSanctions(request: Registers.GetCompaniesKrsByKrsSanctionsRequest, options?: RequestOptions): ApiPromise<CompaniesKrsSanctionsResponse, Registers.GetCompaniesKrsByKrsSanctionsError>`
- **Wire**: `GET /companies/krs/{krs}/sanctions`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsSanctionsResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsSanctionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsSanctionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsSanctionsResponse` | `companiesKrsSanctionsResponseSchema` | `src/models/companies-krs-sanctions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsSecuredLiabilities

- **Signature**: `getCompaniesKrsByKrsSecuredLiabilities(request: Registers.GetCompaniesKrsByKrsSecuredLiabilitiesRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsSecuredLiabilitiesError>`
- **Wire**: `GET /companies/krs/{krs}/secured-liabilities`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsSecuredLiabilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsSecuredLiabilitiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsTenders

- **Signature**: `getCompaniesKrsByKrsTenders(request: Registers.GetCompaniesKrsByKrsTendersRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsTendersError>`
- **Wire**: `GET /companies/krs/{krs}/tenders`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsTendersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsTendersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsTrademarks

- **Signature**: `getCompaniesKrsByKrsTrademarks(request: Registers.GetCompaniesKrsByKrsTrademarksRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /companies/krs/{krs}/trademarks`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Registers.GetCompaniesKrsByKrsTrademarksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

### getCompaniesKrsByKrsTransportLicenses

- **Signature**: `getCompaniesKrsByKrsTransportLicenses(request: Registers.GetCompaniesKrsByKrsTransportLicensesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsTransportLicensesError>`
- **Wire**: `GET /companies/krs/{krs}/transport-licenses`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsTransportLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsTransportLicensesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsWasteRegistry

- **Signature**: `getCompaniesKrsByKrsWasteRegistry(request: Registers.GetCompaniesKrsByKrsWasteRegistryRequest, options?: RequestOptions): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsWasteRegistryError>`
- **Wire**: `GET /companies/krs/{krs}/waste-registry`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompaniesKrsBeneficiariesResponse`
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsWasteRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsWasteRegistryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompaniesKrsBeneficiariesResponse` | `companiesKrsBeneficiariesResponseSchema` | `src/models/companies-krs-beneficiaries-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompaniesKrsByKrsWebsiteFacts

- **Signature**: `getCompaniesKrsByKrsWebsiteFacts(request: Registers.GetCompaniesKrsByKrsWebsiteFactsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsWebsiteFactsError>`
- **Wire**: `GET /companies/krs/{krs}/website-facts`
- **Auth**: any of `apiKeyAuth`, `bearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `CompabaseError` with `kind: "api"`, an instance of `Registers.GetCompaniesKrsByKrsWebsiteFactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [400] `ErrorResponse` · `"errorResponse3"` [401] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registers.GetCompaniesKrsByKrsWebsiteFactsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `krs` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

