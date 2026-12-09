import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Companies } from "./resources/companies.js";
import { Financials } from "./resources/financials.js";
import { Health } from "./resources/health.js";
import { News } from "./resources/news.js";
import { Persons } from "./resources/persons.js";
import { Registers } from "./resources/registers.js";
import { Tenders } from "./resources/tenders.js";
import { Usage } from "./resources/usage.js";
import { Watchlist } from "./resources/watchlist.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * ### Introduction
 * Versioned JSON API for Polish company data: KRS search and full profiles, CEIDG (sole
 * proprietors) by NIP, financial statements and document inventory, peer statistics, company
 * connections, news/UGC, Warsaw Stock Exchange (GPW) listings, and watchlist management.
 *
 * ### Base URL
 * `https://compabase.com/api/v1/`
 *
 * ### Authentication
 * Send your key in header `X-API-Key: ` or `Authorization: Bearer `.
 *
 * API keys are self-service: create a free account, then generate and manage your keys in the API
 * key dashboard. Usage is billed according to your plan. See the pricing page for details.
 *
 * Authenticated requests return **contact email** on company profiles and search rows when
 * available (same data as the logged-in web UI). Public unauthenticated site pages still gate
 * emails.
 *
 * ### Error Model
 * `{ "statusCode": 400, "statusMessage": "...", "message": "...", "data": { "error": { "code":
 * "...", "message": "...", "details": { ... } } } }`
 *
 * The outer envelope (`statusCode`, `statusMessage`, `message`) is set by the Nitro server
 * framework. The domain error object lives under `data.error` with a machine-readable `code`, a
 * human-readable `message`, and optional `details`.
 *
 * ### Validation Rules
 * - invalid numeric ranges (`*_min > *_max`) -> `400 INVALID_RANGE`
 * - invalid booleans (`primary_only`, `has_email`, `has_website`, `status_active`) -> `400
 *   INVALID_BOOLEAN`
 * - invalid cursor UUID -> `400 INVALID_CURSOR`
 * - invalid KRS format -> `400 INVALID_KRS`
 * - invalid NIP format -> `400 INVALID_NIP`
 * - too-short keyword token ( `400 INVALID_KEYWORDS`
 * - mutually exclusive parameters supplied together (e.g. `cursor` and `offset`) -> `400
 *   CONFLICTING_PARAMETERS`
 *
 * ### Quota Accounting
 * Each key is tied to your account plan and has a monthly `api_requests` limit that resets with the
 * UTC calendar month (see `GET /usage` for `monthUtc` / `resetsAtUtc`). Limits by plan: Free 100,
 * Pro 5 000, Scale 100 000, Enterprise – custom.
 *
 * - quota is consumed by authenticated `/api/v1` requests, except `GET /usage`
 * - requests that fail before authentication succeeds (`401`) do not consume quota
 * - requests rejected because quota is already exhausted (`429`) do not consume additional quota
 * - other authenticated responses, including `200`, `400`, and `404`, consume quota
 *
 * ### Bulk pulls
 * Use `GET /companies/export` (or `GET /companies` with `limit` up to **500**) plus cursor
 * pagination (`cursor` = last `entity_id`) to enrich large lists. Each page consumes **one**
 * `api_requests` unit — not the portal/MCP `export_companies` meter. For a full profile, call `GET
 * /companies/krs/{krs}` once per company.
 */
export class CompabaseClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #companies?: Companies;
  #financials?: Financials;
  #health?: Health;
  #news?: News;
  #persons?: Persons;
  #registers?: Registers;
  #tenders?: Tenders;
  #usage?: Usage;
  #watchlist?: Watchlist;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "COMPABASE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "CompabaseClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get companies(): Companies {
    return (this.#companies ??= new Companies(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Financial statements, original filings and financial statistics of one company.
   */
  get financials(): Financials {
    return (this.#financials ??= new Financials(this.#rawClient, this.#servers, this.#auth));
  }

  get health(): Health {
    return (this.#health ??= new Health(this.#rawClient, this.#servers));
  }

  get news(): News {
    return (this.#news ??= new News(this.#rawClient, this.#servers, this.#auth));
  }

  get persons(): Persons {
    return (this.#persons ??= new Persons(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Public-register data of one company (CRBR, MSiG, KRZ, URE, BDO, SUDOP, KNF, FE, FTS, BZP/TED,
   * NFZ contracts and waiting lists, sanctions and PEP lists, Warsaw Stock Exchange, real estate,
   * secured liabilities, website facts).
   */
  get registers(): Registers {
    return (this.#registers ??= new Registers(this.#rawClient, this.#servers, this.#auth));
  }

  get tenders(): Tenders {
    return (this.#tenders ??= new Tenders(this.#rawClient, this.#servers, this.#auth));
  }

  get usage(): Usage {
    return (this.#usage ??= new Usage(this.#rawClient, this.#servers, this.#auth));
  }

  get watchlist(): Watchlist {
    return (this.#watchlist ??= new Watchlist(this.#rawClient, this.#servers, this.#auth));
  }
}
