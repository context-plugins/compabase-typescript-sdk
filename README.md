# Compabase

[![Built with APIMatic][apimatic-badge]][apimatic-url] [![License: MIT][license-badge]][license-url]

The Compabase SDK for TypeScript provides typed access to the Compabase REST APIs from Node.js and the browser.

> [!TIP]
> **Looking for a specific signature, request field, model, enum or error type?** This SDK ships a generated, machine-readable **[SDK map](sdk-map.md)** — a lookup index of the whole TypeScript surface. Consult it **before** grepping or scanning the source tree; it answers most contract questions directly and, where a source file is genuinely needed, names the exact one to open. Details under [SDK map](#sdk-map).

### Introduction
Versioned JSON API for Polish company data: KRS search and full profiles, CEIDG (sole
proprietors) by NIP, financial statements and document inventory, peer statistics,
company connections, news/UGC, Warsaw Stock Exchange (GPW) listings, and watchlist management.

### Base URL
`https://compabase.com/api/v1/`

### Authentication
Send your key in header `X-API-Key: ` or `Authorization: Bearer `.

API keys are self-service: create a free account, then generate and manage your keys in the
API key dashboard.
Usage is billed according to your plan. See the
pricing page for details.

Authenticated requests return **contact email** on company profiles and search rows when
available (same data as the logged-in web UI). Public unauthenticated site pages still gate emails.

### Error Model
`{ "statusCode": 400, "statusMessage": "...", "message": "...", "data": { "error": { "code": "...", "message": "...", "details": { ... } } } }`

The outer envelope (`statusCode`, `statusMessage`, `message`) is set by the Nitro server framework.
The domain error object lives under `data.error` with a machine-readable `code`, a human-readable
`message`, and optional `details`.

### Validation Rules
- invalid numeric ranges (`*_min > *_max`) -> `400 INVALID_RANGE`
- invalid booleans (`primary_only`, `has_email`, `has_website`, `status_active`) -> `400 INVALID_BOOLEAN`
- invalid cursor UUID -> `400 INVALID_CURSOR`
- invalid KRS format -> `400 INVALID_KRS`
- invalid NIP format -> `400 INVALID_NIP`
- too-short keyword token ( `400 INVALID_KEYWORDS`
- mutually exclusive parameters supplied together (e.g. `cursor` and `offset`) -> `400 CONFLICTING_PARAMETERS`

### Quota Accounting
Each key is tied to your account plan and has a monthly `api_requests` limit that resets
with the UTC calendar month (see `GET /usage` for `monthUtc` / `resetsAtUtc`). Limits by
plan: Free 100, Pro 5 000, Scale 100 000, Enterprise – custom.

- quota is consumed by authenticated `/api/v1` requests, except `GET /usage`
- requests that fail before authentication succeeds (`401`) do not consume quota
- requests rejected because quota is already exhausted (`429`) do not consume additional quota
- other authenticated responses, including `200`, `400`, and `404`, consume quota

### Bulk pulls
Use `GET /companies/export` (or `GET /companies` with `limit` up to **500**) plus cursor
pagination (`cursor` = last `entity_id`) to enrich large lists. Each page consumes **one**
`api_requests` unit — not the portal/MCP `export_companies` meter. For a full profile,
call `GET /companies/krs/{krs}` once per company.

---

## Installation

The SDK compiles to `dist/` before it can be referenced — run its `build` script once in the SDK folder, then add it to your project by path:

```bash
npm install <path-to-sdk>
```

---

## Quick Start

Create one client and reuse it. Configure its behaviour through [ClientOptions](src/client-options.ts).

```ts
import { CompabaseClient } from "compabase";

const client = new CompabaseClient({
  apiKeyAuth: "YOUR_API_KEY",
  bearerAuth: "YOUR_BEARER_TOKEN",
});
```

Nothing in `ClientOptions` is required — `new CompabaseClient()` compiles — and each option left out falls back to its default. This API declares one environment, so there is no environment to select and no host to state at the construction site.

### From CommonJS

The package ships both dialects from a single entry, so `require` works with full types. In a TypeScript CommonJS file use the `import ... = require(...)` form — a plain destructuring `require` runs fine but gives you `any`.

```ts
import sdk = require("compabase");

const client = new sdk.CompabaseClient({
  apiKeyAuth: "YOUR_API_KEY",
  bearerAuth: "YOUR_BEARER_TOKEN",
});
```

---

## Usage

For code examples and error responses, see [API Reference](api-reference.md).

---

## SDK map

This SDK ships a generated **SDK map** — [`sdk-map.md`](sdk-map.md) plus the pages under [`map/operations/`](map/operations/companies.md) — a deterministic, lookup-oriented table of contents of the TypeScript surface, generated alongside the SDK.

**Read it before scanning the source.** Whether you are an AI coding assistant or searching by hand, the map answers "what is the exact …" by lookup for every call-level contract, and for anything it does not carry it names the one file that does:

- **[`sdk-map.md`](sdk-map.md)** — the index: client construction, the one error family, the non-throwing `.asApiResult()` form, servers, environments and auth, the model locator, the runtime facts, and the SDK-wide defaults every operation relies on.
- **[`map/operations/`](map/operations/companies.md)** — one page per resource: the exact signature and return type, the verb and route, the request body and its media type, a **Fields** table giving every request field its channel, and a **Type sources** table naming the file and schema value of every type the operation mentions.

Model shapes — object properties with their wire names, enum member names and wire values, union variants — are **not** duplicated in the map, and not in the API reference either. Both name the type and the file to read; take the pair from the operation's **Type sources** table and read the declaring file. That file is the single source of truth and cannot go stale against the code.

**Each operation block states only what is specific to it.** The SDK-wide defaults are stated once in [`sdk-map.md`](sdk-map.md) — the call shape, the base `ApiError`, the default server group — and a block departs from one only by saying so, so a block silent on a point is telling you the default applies. Take it and move on rather than opening the source to confirm.

### Which one to reach for

The map and the [API reference](api-reference.md) answer different questions, and both are generated from this SDK so they stay in lockstep with the code.

| Use | For |
| --- | --- |
| **[`sdk-map.md`](sdk-map.md) + [`map/operations/`](map/operations/companies.md)** | Traversing the SDK and working out its surface — locating the operation you need (this SDK exposes **58 operations**), its exact signature, which credential it sends, which channel every request field travels on, which error type it rejects with and how to read it, and the file behind any type. This is the index to consume the SDK from, and the one to reach for first. |
| **[`api-reference.md`](api-reference.md)** | Usage guidance for a single operation once you know which one you want — a code sample for each of the two call forms (awaiting it, and the non-throwing `.asApiResult()`), per-parameter descriptions, and the success and error types it resolves or rejects with. |

---

## License

This SDK is distributed under the [MIT License](LICENSE).

---

## Support

Refer to the [API reference](api-reference.md) for detailed information on available operations with code samples.

---

[license-url]: LICENSE
[license-badge]: https://img.shields.io/badge/License-MIT-blue.svg
[apimatic-url]: https://www.apimatic.io
[apimatic-badge]: https://www.apimatic.io/hubfs/Built-with-APIMatic-badge.svg
