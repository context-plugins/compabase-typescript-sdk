import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  companiesKrsBeneficiariesResponseSchema,
  type CompaniesKrsBeneficiariesResponse,
} from "../models/companies-krs-beneficiaries-response.js";
import {
  companiesKrsSanctionsResponseSchema,
  type CompaniesKrsSanctionsResponse,
} from "../models/companies-krs-sanctions-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { langVariantImzanoSchema, type LangVariantImzano } from "../models/lang-variant-imzano.js";
import type { Servers } from "../servers.js";

/**
 * Public-register data of one company (CRBR, MSiG, KRZ, URE, BDO, SUDOP, KNF, FE, FTS, BZP/TED, NFZ
 * contracts and waiting lists, sanctions and PEP lists, Warsaw Stock Exchange, real estate, secured
 * liabilities, website facts).
 */
export class Registers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getCeidgNipByNipFacilities
   *
   * @remarks
   * Pharmacies and pharmacy points from the Pharmacy Register (Centrum e-Zdrowia) and schools,
   * kindergartens and other educational institutions from RSPO run by the company: counts, number
   * of students, number of towns and the list of facilities with address and status. Same data as
   * MCP `get_company_facilities`. One request = one API call from the monthly quota.
   *
   * @returns Facilities (null when the company runs none).
   *
   * @throws {@link Registers.GetCeidgNipByNipFacilitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipFacilities(
    request: Registers.GetCeidgNipByNipFacilitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipFacilitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/facilities"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipFacilitiesError,
      },
      options,
    );
  }

  /**
   * getCeidgNipByNipMarketEnvironment
   *
   * @remarks
   * Same as `/companies/krs/{krs}/market-environment` for sole proprietors (CEIDG) with a public
   * profile, matched by the main PKD class (PKD 2007 or PKD 2025). Indicators include the
   * latest-month GUS retail price of what the industry sells (e.g. a men's haircut for
   * hairdressers, a 5 km taxi ride for taxi drivers, bread for bakeries). Same data as MCP
   * `get_company_market_environment` called with `nip`. One request = one API call from the monthly
   * quota.
   *
   * @returns Market environment.
   *
   * @throws {@link Registers.GetCeidgNipByNipMarketEnvironmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipMarketEnvironment(
    request: Registers.GetCeidgNipByNipMarketEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipMarketEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/market-environment"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [
          { name: "lang", value: request.lang, schema: s.optional(s.lazy(() => langVariantImzanoSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipMarketEnvironmentError,
      },
      options,
    );
  }

  /**
   * getCeidgNipByNipNfzQueues
   *
   * @remarks
   * NFZ (National Health Fund) waiting lists of a healthcare provider by NIP (sole proprietors and
   * any other provider) from the NFZ "Terminy leczenia" API: every NFZ-funded service it runs a
   * waiting list for, per location — NFZ forecast waiting time (stable and urgent case), people
   * waiting, average wait, address, phone, children, accessibility. Sorted by shortest wait.
   * Refreshed twice a week. The forecast is not a booking. Same data as MCP
   * `get_company_nfz_queues`.
   *
   * @returns NFZ waiting lists for the NIP.
   *
   * @throws {@link Registers.GetCeidgNipByNipNfzQueuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipNfzQueues(
    request: Registers.GetCeidgNipByNipNfzQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipNfzQueuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/nfz-queues"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [
          { name: "service", value: request.service, schema: s.optional(s.string()) },
          { name: "town", value: request.town, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipNfzQueuesError,
      },
      options,
    );
  }

  /**
   * getCeidgNipByNipProcurementCounterparties
   *
   * @remarks
   * Buyers, contractors and consortium partners of a company or a sole proprietor (public CEIDG
   * profile) by NIP, from BZP, TED and CRU. Same data as MCP
   * `get_company_procurement_counterparties`. One request = one API call from the monthly quota.
   *
   * @returns Counterparties.
   *
   * @throws {@link Registers.GetCeidgNipByNipProcurementCounterpartiesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipProcurementCounterparties(
    request: Registers.GetCeidgNipByNipProcurementCounterpartiesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipProcurementCounterpartiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/procurement-counterparties"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipProcurementCounterpartiesError,
      },
      options,
    );
  }

  /**
   * getCeidgNipByNipTransportLicenses
   *
   * @remarks
   * Same as `/companies/krs/{krs}/transport-licenses` for sole proprietors with a public profile
   * (and any company) by NIP. Same data as MCP `get_company_transport_licenses`. One request = one
   * API call from the monthly quota.
   *
   * @returns KREPTD licences and permits; 404 when the NIP is not in KREPTD.
   *
   * @throws {@link Registers.GetCeidgNipByNipTransportLicensesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipTransportLicenses(
    request: Registers.GetCeidgNipByNipTransportLicensesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipTransportLicensesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/transport-licenses"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipTransportLicensesError,
      },
      options,
    );
  }

  /**
   * getCeidgNipByNipWebsiteFacts
   *
   * @remarks
   * Same as `/companies/krs/{krs}/website-facts` for sole proprietors with a public profile (and
   * any company) by NIP. Same data as MCP `get_company_website_facts`. One request = one API call
   * from the monthly quota.
   *
   * @returns Website facts.
   *
   * @throws {@link Registers.GetCeidgNipByNipWebsiteFactsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCeidgNipByNipWebsiteFacts(
    request: Registers.GetCeidgNipByNipWebsiteFactsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCeidgNipByNipWebsiteFactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ceidg/nip/{nip}/website-facts"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "nip", value: request.nip, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCeidgNipByNipWebsiteFactsError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsArticles
   *
   * @remarks
   * Full text of the company's latest articles of association or statute (umowa spółki / statut)
   * from the KRS register files (RAR, Repozytorium Akt Rejestrowych), with document metadata. `doc`
   * and `text` are null when the document is not available. Same data as MCP
   * `get_company_articles`. One request = one API call from the monthly quota.
   *
   * @returns Latest articles of association / statute.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsArticles(
    request: Registers.GetCompaniesKrsByKrsArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/articles"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsBeneficiaries
   *
   * @remarks
   * Beneficial owners of a KRS company from the Central Register of Beneficial Owners (CRBR) —
   * name, nationality, country of residence and nature/extent of control. PESEL is never returned
   * (birth year only). Sole proprietors are not in CRBR. Same data as MCP
   * `get_company_beneficiaries`. One request = one API call from the monthly quota.
   *
   * @returns CRBR filing with the list of beneficial owners.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsBeneficiariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsBeneficiaries(
    request: Registers.GetCompaniesKrsByKrsBeneficiariesRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsBeneficiariesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/beneficiaries"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsBeneficiariesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsCorporateTax
   *
   * @remarks
   * Individual CIT data published by the Ministry of Finance for the largest taxpayers (revenue
   * above EUR 50 million) and tax capital groups: revenue, costs, income, loss, tax base and tax
   * due per year (PLN with EUR/USD), effective rate and national rank by tax due. Revenue, costs
   * and income are tax-return categories, not accounting figures, so they differ from the financial
   * statement. Same data as MCP `get_company_corporate_tax`. One request = one API call from the
   * monthly quota.
   *
   * @returns CIT data (null when the company is not in the published lists).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsCorporateTaxError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsCorporateTax(
    request: Registers.GetCompaniesKrsByKrsCorporateTaxRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsCorporateTaxError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/corporate-tax"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsCorporateTaxError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsCourtGazette
   *
   * @remarks
   * Notices about the company published in the Court and Commercial Gazette (Monitor Sądowy i
   * Gospodarczy) — creditor calls, dissolution, mergers, liquidation, transformations — matched by
   * KRS or NIP. Same data as MCP `get_company_court_gazette`. One request = one API call from the
   * monthly quota.
   *
   * @returns MSiG notices, newest first.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsCourtGazetteError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsCourtGazette(
    request: Registers.GetCompaniesKrsByKrsCourtGazetteRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsCourtGazetteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/court-gazette"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsCourtGazetteError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsEnergyLicenses
   *
   * @remarks
   * Energy Regulatory Office (URE) concessions — electricity, gas, heat and liquid fuels — with
   * validity dates and pending applications. Keyed by the company's NIP. Same data as MCP
   * `get_company_energy_licenses`. One request = one API call from the monthly quota.
   *
   * @returns URE concessions (null when the company holds none).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsEnergyLicensesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsEnergyLicenses(
    request: Registers.GetCompaniesKrsByKrsEnergyLicensesRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEnergyLicensesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/energy-licenses"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsEnergyLicensesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsEuFunds
   *
   * @remarks
   * EU cohesion-fund projects (Fundusze Europejskie, official MFiPR project lists) — programme, EU
   * co-financing, total value and dates. Keyed by NIP. Not TED procurement, not FTS Commission
   * grants, not SUDOP state aid. Same data as MCP `get_company_eu_funds`. One request = one API
   * call from the monthly quota.
   *
   * @returns European Funds projects of the company.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsEuFundsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsEuFunds(
    request: Registers.GetCompaniesKrsByKrsEuFundsRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEuFundsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/eu-funds"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsEuFundsError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsEuGrants
   *
   * @remarks
   * European Commission Financial Transparency System awards — Horizon, LIFE, Erasmus+ and other
   * direct/indirect management grants and contracts. Keyed by NIP (VAT). Same data as MCP
   * `get_company_procurement`. One request = one API call from the monthly quota.
   *
   * @returns FTS awards of the company.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsEuGrantsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsEuGrants(
    request: Registers.GetCompaniesKrsByKrsEuGrantsRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsEuGrantsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/eu-grants"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsEuGrantsError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsFacilities
   *
   * @remarks
   * Pharmacies and pharmacy points from the Pharmacy Register (Centrum e-Zdrowia) and schools,
   * kindergartens and other educational institutions from RSPO run by the company: counts, number
   * of students, number of towns and the list of facilities with address and status. Same data as
   * MCP `get_company_facilities`. One request = one API call from the monthly quota.
   *
   * @returns Facilities (null when the company runs none).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsFacilitiesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsFacilities(
    request: Registers.GetCompaniesKrsByKrsFacilitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsFacilitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/facilities"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsFacilitiesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsFilingTimeliness
   *
   * @remarks
   * For each recent financial year: period end, the date the annual financial statement was filed
   * (KRS register entries and the Financial Document Repository), the statutory deadline (year end
   * + 6 months + 15 days; +3 months for 2019–2020), days late or not filed, and whether a statutory
   * auditor's report was filed. Also `overdue_year` when the latest statement is past its deadline
   * and missing. Same data as MCP `get_company_filing_timeliness`. One request = one API call from
   * the monthly quota.
   *
   * @returns Filing timeliness (null when the company has never filed a financial statement).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsFilingTimelinessError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsFilingTimeliness(
    request: Registers.GetCompaniesKrsByKrsFilingTimelinessRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsFilingTimelinessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/filing-timeliness"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsFilingTimelinessError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsFinancialLicenses
   *
   * @remarks
   * Polish Financial Supervision Authority (KNF) registers — licences and entries of banks, payment
   * / e-money institutions, investment firms, insurers, lending institutions and agents, with KNF
   * number, status, registration, decision and strike-off dates and services. Keyed by NIP. Same
   * data as MCP `get_company_financial_supervision`. One request = one API call from the monthly
   * quota.
   *
   * @returns KNF entries (null when the company has none).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsFinancialLicensesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsFinancialLicenses(
    request: Registers.GetCompaniesKrsByKrsFinancialLicensesRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsFinancialLicensesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/financial-licenses"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsFinancialLicensesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsGpw
   *
   * @remarks
   * Listing snapshot for a KRS company matched to GPW Main Market, NewConnect, or GlobalConnect:
   * ticker, ISIN, last close and change, market cap, shares, EPS, P/E, dividend and yield, plus a
   * few recent daily bars. Quotes delayed ~15 minutes, in PLN.
   *
   * Not an official GPW licensed feed. `gpw` is `null` when the company is not listed / not
   * matched.
   *
   * Optional history (still capped — never the full MAX chart):
   * - `include=series` — daily OHLCV, default 250 bars, max 2000 (`series_limit`)
   * - `include=intraday` — 1-minute bars for the last 10 calendar days
   * - combine as `include=series,intraday`
   *
   * @returns Listing snapshot (`gpw` may be null).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsGpwError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsGpw(
    request: Registers.GetCompaniesKrsByKrsGpwRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsGpwError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/gpw"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [
          { name: "include", value: request.include, schema: s.optional(s.string()) },
          { name: "series_limit", value: request.seriesLimit, schema: s.defaulted(s.int(), 250) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsGpwError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsInsolvency
   *
   * @remarks
   * Bankruptcy and restructuring proceedings from the National Debtor Register (Krajowy Rejestr
   * Zadłużonych, KRZ): case numbers, court, proceeding type and status, key dates. Same data as MCP
   * `get_company_debt_registry`. One request = one API call from the monthly quota.
   *
   * @returns KRZ proceedings of the company.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsInsolvencyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsInsolvency(
    request: Registers.GetCompaniesKrsByKrsInsolvencyRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsInsolvencyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/insolvency"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsInsolvencyError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsMarketEnvironment
   *
   * @remarks
   * Market environment of the company's industry, matched by its NAICS classification (else PKD
   * 2007 class) and offer (CPV): a one-sentence `summary` with `tone` (favourable, unfavourable,
   * mixed, stable) and up to 4 strongest, non-overlapping `indicators`. Each indicator has a
   * `headline`, a concrete `observation` with figures, `impact` on the company (positive, negative,
   * neutral), `source`, `unit` and the time `series`. Indicators: revenue growth and median net
   * margin of comparable companies computed from KRS financial statements (yearly), demand (sales
   * or services volume, output), prices and bankruptcies from Monitly (Eurostat, GUS; monthly or
   * quarterly), retail prices of what the company offers. Texts in `lang` (pl, en, de; default pl).
   * `market_environment` is null when no statistics match the company's industry. Same data as MCP
   * `get_company_market_environment`. One request = one API call from the monthly quota.
   *
   * @returns Market environment (null when no statistics match the company's industry).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsMarketEnvironmentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsMarketEnvironment(
    request: Registers.GetCompaniesKrsByKrsMarketEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsMarketEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/market-environment"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [
          { name: "lang", value: request.lang, schema: s.optional(s.lazy(() => langVariantImzanoSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsMarketEnvironmentError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsNfzContracts
   *
   * @remarks
   * NFZ (National Health Fund) contracts of a healthcare provider — contract value per year since
   * 2008, types of care with NFZ branch and the largest contracts (PLN). Keyed by the company's
   * NIP. Same data as MCP `get_company_nfz_contracts`.
   *
   * @returns NFZ contracts (`nfz` is null when the company has no NFZ contracts).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsNfzContractsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsNfzContracts(
    request: Registers.GetCompaniesKrsByKrsNfzContractsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsNfzContractsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/nfz-contracts"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsNfzContractsError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsNfzQueues
   *
   * @remarks
   * NFZ (National Health Fund) waiting lists of a healthcare provider from the NFZ "Terminy
   * leczenia" API: every NFZ-funded service it runs a waiting list for, per location — NFZ forecast
   * waiting time (stable and urgent case), people waiting, average wait, address, phone, children,
   * accessibility. Sorted by shortest wait. Refreshed twice a week. The forecast is not a booking.
   * Same data as MCP `get_company_nfz_queues`.
   *
   * @returns NFZ waiting lists (`queues` is null when the provider has none).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsNfzQueuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsNfzQueues(
    request: Registers.GetCompaniesKrsByKrsNfzQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsNfzQueuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/nfz-queues"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [
          { name: "service", value: request.service, schema: s.optional(s.string()) },
          { name: "town", value: request.town, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsNfzQueuesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsProcurementCounterparties
   *
   * @remarks
   * Buyers the company most often wins public contracts from, contractors it most often awards
   * contracts to, and consortium partners — from BZP, TED and CRU. Each with KRS (when known),
   * number of contracts, total value (PLN/EUR/USD) and years; top 20 per role plus totals. Same
   * data as MCP `get_company_procurement_counterparties`. One request = one API call from the
   * monthly quota.
   *
   * @returns Counterparties (null when the company has no public procurement).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsProcurementCounterpartiesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsProcurementCounterparties(
    request: Registers.GetCompaniesKrsByKrsProcurementCounterpartiesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CompaniesKrsBeneficiariesResponse,
    Registers.GetCompaniesKrsByKrsProcurementCounterpartiesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/procurement-counterparties"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsProcurementCounterpartiesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsProcurementDisputes
   *
   * @remarks
   * National Appeal Chamber (Krajowa Izba Odwoławcza, KIO) rulings in public procurement disputes
   * involving the company: appeal counts by outcome (upheld, dismissed, discontinued, rejected),
   * cases as participant or contracting authority, and the list of rulings with case number, date,
   * role, outcome, counterparty, topic and link. Same data as MCP
   * `get_company_procurement_disputes`. One request = one API call from the monthly quota.
   *
   * @returns KIO rulings (null when none are on record).
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsProcurementDisputes(
    request: Registers.GetCompaniesKrsByKrsProcurementDisputesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/procurement-disputes"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsPublicAid
   *
   * @remarks
   * Public aid and de minimis aid from SUDOP (UOKiK) — full case list with amount, grantor, aid
   * measure, purpose and date. Keyed by NIP. Same data as MCP `get_company_public_aid`. One request
   * = one API call from the monthly quota.
   *
   * @returns Public aid cases of the company.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsPublicAidError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsPublicAid(
    request: Registers.GetCompaniesKrsByKrsPublicAidRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsPublicAidError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/public-aid"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsPublicAidError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsPublicBenefit
   *
   * @remarks
   * Whether the organisation is on the NIW-CRSO list of public benefit organisations eligible for
   * 1.5% of personal income tax, and the amounts transferred by tax offices per year with
   * approximate number of donors, national and regional rank and year-on-year change. Same data as
   * MCP `get_company_public_benefit`. One request = one API call from the monthly quota.
   *
   * @returns OPP data (null when the organisation is neither listed nor received transfers).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsPublicBenefitError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsPublicBenefit(
    request: Registers.GetCompaniesKrsByKrsPublicBenefitRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsPublicBenefitError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/public-benefit"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsPublicBenefitError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsPublicContracts
   *
   * @remarks
   * Contracts the company signed with public-sector bodies as contractor, from the Central Register
   * of Contracts (CRU, Ministry of Finance): counts, total value in PLN/USD/EUR, number of buyers,
   * top buyers and the list of contracts with date, subject (with EN/DE translation), value, buyer,
   * status and link. Same data as MCP `get_company_public_contracts`. One request = one API call
   * from the monthly quota.
   *
   * @returns Public contracts (null when none are on record).
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsPublicContracts(
    request: Registers.GetCompaniesKrsByKrsPublicContractsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/public-contracts"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsRailPunctuality
   *
   * @remarks
   * Train punctuality of a passenger rail carrier from PKP PLK open rail data (last 30 days): runs,
   * share on time (arrival at the final station under 6 minutes late, as in UTK statistics),
   * average delay, cancellations, comparison with all carriers in Poland and rank, day-by-day
   * series, punctuality by category/line, worst trains and runs, other carriers. `rail_punctuality`
   * is null for companies that are not rail carriers. Same data as MCP
   * `get_company_rail_punctuality`. One request = one API call from the monthly quota.
   *
   * @returns Train punctuality (null when the company is not a rail carrier).
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsRailPunctuality(
    request: Registers.GetCompaniesKrsByKrsRailPunctualityRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/rail-punctuality"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsRealEstate
   *
   * @remarks
   * Company real estate from the latest financial statement (period ending 2025+): land incl.
   * perpetual usufruct, buildings and premises, investment property (book values in PLN/EUR/USD),
   * plus properties named as mortgage collateral (address, land-register KW numbers, creditor).
   * Micro and small entities have no such breakdown. Same data as MCP `get_company_real_estate`.
   * One request = one API call from the monthly quota.
   *
   * @returns Real estate (null when the balance sheet shows none).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsRealEstateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsRealEstate(
    request: Registers.GetCompaniesKrsByKrsRealEstateRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsRealEstateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/real-estate"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsRealEstateError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsSanctions
   *
   * @remarks
   * Sanctions and PEP screening for a KRS company.
   *
   * Entries with `kind: entity` (or no `kind`) are the company itself on a sanctions list (MSWiA,
   * EU, US, UK, World Bank), matched by KRS, NIP or REGON: the name on the list, listed and removed
   * dates, restrictive measures and the legal grounds. Polish text stays in `measures` /
   * `justification`; English and German are in `measures_i18n` / `justification_i18n`.
   *
   * Entries with `kind: person` are board members, proxies, owners and beneficial owners matched to
   * sanctions lists (EU, UN, US, UK, MSWiA) or to PEP sources (Sejm, Wikidata, boards of companies
   * majority-owned by the State Treasury): `list_kind`, `confidence`, the role in the company and
   * public positions.
   *
   * `sanctions` is `null` when nothing matched.
   *
   * @returns Sanctions and PEP payload. `sanctions` is null when nothing matched.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsSanctionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsSanctions(
    request: Registers.GetCompaniesKrsByKrsSanctionsRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsSanctionsResponse, Registers.GetCompaniesKrsByKrsSanctionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/sanctions"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsSanctionsResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsSanctionsError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsSecuredLiabilities
   *
   * @remarks
   * Secured liabilities disclosed in the notes to the latest financial statement (period ending
   * 2025+): mortgages, registered / financial pledges, transfers of ownership, assignments — with
   * creditor, amount, secured debt, asset and land-register (KW) numbers. Same data as MCP
   * `get_company_secured_liabilities`. One request = one API call from the monthly quota.
   *
   * @returns Secured liabilities (null when nothing is disclosed).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsSecuredLiabilitiesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsSecuredLiabilities(
    request: Registers.GetCompaniesKrsByKrsSecuredLiabilitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsSecuredLiabilitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/secured-liabilities"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsSecuredLiabilitiesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsTenders
   *
   * @remarks
   * Public procurement of one company: national tenders from the Public Procurement Bulletin (BZP)
   * and EU-threshold tenders from TED — as contractor (awards won) and as contracting authority.
   * Returns `national` and `eu` blocks. Same data as MCP `get_company_public_tenders /
   * get_company_eu_tenders`. One request = one API call from the monthly quota.
   *
   * @returns `national` (BZP) and `eu` (TED) procurement of the company.
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsTendersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsTenders(
    request: Registers.GetCompaniesKrsByKrsTendersRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsTendersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/tenders"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsTendersError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsTrademarks
   *
   * @remarks
   * Trademarks owned or applied for by the company in the Polish Patent Office (UPRP): counts
   * (total, active, pending), first and last application date and the list with number, name, type,
   * status, dates, Nice classes and link. Same data as MCP `get_company_trademarks`. One request =
   * one API call from the monthly quota.
   *
   * @returns Trademarks (null when none are on record).
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsTrademarks(
    request: Registers.GetCompaniesKrsByKrsTrademarksRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/trademarks"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsTransportLicenses
   *
   * @remarks
   * KREPTD register of road transport undertakings (GITD) — EU community licences (goods over / up
   * to 3.5 t, passengers) and national road carrier permits with number, status (`valid`,
   * `suspended`, `withdrawn`, `revoked`, `expired`, …), issue and expiry dates, issuing authority,
   * vehicle counts, current certified copies (wypisy) and `fleet_estimate` (max of permit vehicles,
   * licence vehicles and current certified copies). Keyed by NIP. Same data as MCP
   * `get_company_transport_licenses`. One request = one API call from the monthly quota.
   *
   * @returns KREPTD entry (`transport` is null when the company holds no licence or permit).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsTransportLicensesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsTransportLicenses(
    request: Registers.GetCompaniesKrsByKrsTransportLicensesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsTransportLicensesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/transport-licenses"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsTransportLicensesError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsWasteRegistry
   *
   * @remarks
   * BDO register (waste, products and packaging) — registration number, number of sites, activity
   * flags and decisions with issue and validity dates. Keyed by NIP. Same data as MCP
   * `get_company_waste_registry`. One request = one API call from the monthly quota.
   *
   * @returns BDO entry (null when the company is not registered).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsWasteRegistryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsWasteRegistry(
    request: Registers.GetCompaniesKrsByKrsWasteRegistryRequest,
    options?: RequestOptions,
  ): ApiPromise<CompaniesKrsBeneficiariesResponse, Registers.GetCompaniesKrsByKrsWasteRegistryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/waste-registry"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companiesKrsBeneficiariesResponseSchema },
        errorFactory: Registers.GetCompaniesKrsByKrsWasteRegistryError,
      },
      options,
    );
  }

  /**
   * getCompaniesKrsByKrsWebsiteFacts
   *
   * @remarks
   * Opening hours, branches, offer (CPV divisions and product/service names in PL/EN/DE),
   * certifications, website technology and clients/partners linked from the site (matched to KRS
   * companies), read from the company's own website. Same data as MCP `get_company_website_facts`.
   * One request = one API call from the monthly quota.
   *
   * @returns Website facts (null when nothing has been read from the website).
   *
   * @throws {@link Registers.GetCompaniesKrsByKrsWebsiteFactsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link CompabaseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompaniesKrsByKrsWebsiteFacts(
    request: Registers.GetCompaniesKrsByKrsWebsiteFactsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Registers.GetCompaniesKrsByKrsWebsiteFactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/companies/krs/{krs}/website-facts"),
        auth: anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth),
        pathParams: [{ name: "krs", value: request.krs, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Registers.GetCompaniesKrsByKrsWebsiteFactsError,
      },
      options,
    );
  }
}

export namespace Registers {
  export type GetCeidgNipByNipFacilitiesRequest = {
    /** 10-digit NIP of a sole proprietorship (CEIDG). */
    nip: string;
  };

  export class GetCeidgNipByNipFacilitiesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipFacilitiesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCeidgNipByNipMarketEnvironmentRequest = {
    /** 10-digit NIP (non-digits are stripped). */
    nip: string;
    /** Language of summary, headlines and observations. */
    lang?: LangVariantImzano;
  };

  export class GetCeidgNipByNipMarketEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipMarketEnvironmentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCeidgNipByNipNfzQueuesRequest = {
    nip: string;
    /**
     * Filter by a fragment of the service name (diacritics optional), e.g. `okulist`, `ortoped`,
     * `rezonans`.
     */
    service?: string;
    /** Filter by town or district, e.g. `Poznań`. */
    town?: string;
    /** @default 50 */
    limit?: number;
  };

  export const getCeidgNipByNipNfzQueuesRequestSchema: Schema<GetCeidgNipByNipNfzQueuesRequest> =
    s.lazySchema(() =>
      s.object<GetCeidgNipByNipNfzQueuesRequest>({
        nip: s.string(),
        service: s.optional(s.string()),
        town: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(400)), 50),
      }),
    );

  export class GetCeidgNipByNipNfzQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipNfzQueuesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCeidgNipByNipProcurementCounterpartiesRequest = {
    /** 10-digit NIP (non-digits are stripped). */
    nip: string;
  };

  export class GetCeidgNipByNipProcurementCounterpartiesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipProcurementCounterpartiesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCeidgNipByNipTransportLicensesRequest = {
    /** 10-digit NIP (non-digits are stripped). */
    nip: string;
  };

  export class GetCeidgNipByNipTransportLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipTransportLicensesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCeidgNipByNipWebsiteFactsRequest = {
    /** 10-digit NIP (non-digits are stripped). */
    nip: string;
  };

  export class GetCeidgNipByNipWebsiteFactsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCeidgNipByNipWebsiteFactsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsArticlesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export type GetCompaniesKrsByKrsBeneficiariesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsBeneficiariesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsBeneficiariesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsCorporateTaxRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsCorporateTaxError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsCorporateTaxError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsCourtGazetteRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsCourtGazetteError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsCourtGazetteError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsEnergyLicensesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsEnergyLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsEnergyLicensesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsEuFundsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsEuFundsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsEuFundsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsEuGrantsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsEuGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsEuGrantsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsFacilitiesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsFacilitiesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsFacilitiesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsFilingTimelinessRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsFilingTimelinessError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsFilingTimelinessError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsFinancialLicensesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsFinancialLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsFinancialLicensesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsGpwRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
    /** Comma-separated extras. Supported values `series`, `intraday`. */
    include?: string;
    /** Daily bars when `include` contains `series`. Ignored otherwise. @default 250 */
    seriesLimit?: number;
  };

  export const getCompaniesKrsByKrsGpwRequestSchema: Schema<GetCompaniesKrsByKrsGpwRequest> = s.lazySchema(
    () =>
      s.object<GetCompaniesKrsByKrsGpwRequest>({
        krs: s.string(),
        include: s.optional(s.string()),
        seriesLimit: s.defaulted(s.int().check(s.gte(0), s.lte(2000)), 250),
      }),
  );

  export class GetCompaniesKrsByKrsGpwError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsGpwError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsInsolvencyRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsInsolvencyError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsInsolvencyError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsMarketEnvironmentRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
    /** Language of summary, headlines and observations. */
    lang?: LangVariantImzano;
  };

  export class GetCompaniesKrsByKrsMarketEnvironmentError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsMarketEnvironmentError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCompaniesKrsByKrsNfzContractsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsNfzContractsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsNfzContractsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsNfzQueuesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
    /**
     * Filter by a fragment of the service name (diacritics optional), e.g. `okulist`, `ortoped`,
     * `rezonans`.
     */
    service?: string;
    /** Filter by town or district, e.g. `Poznań`. */
    town?: string;
    /** @default 50 */
    limit?: number;
  };

  export const getCompaniesKrsByKrsNfzQueuesRequestSchema: Schema<GetCompaniesKrsByKrsNfzQueuesRequest> =
    s.lazySchema(() =>
      s.object<GetCompaniesKrsByKrsNfzQueuesRequest>({
        krs: s.string(),
        service: s.optional(s.string()),
        town: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(400)), 50),
      }),
    );

  export class GetCompaniesKrsByKrsNfzQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsNfzQueuesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsProcurementCounterpartiesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsProcurementCounterpartiesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsProcurementCounterpartiesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsProcurementDisputesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export type GetCompaniesKrsByKrsPublicAidRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsPublicAidError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsPublicAidError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsPublicBenefitRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsPublicBenefitError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsPublicBenefitError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsPublicContractsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export type GetCompaniesKrsByKrsRailPunctualityRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export type GetCompaniesKrsByKrsRealEstateRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsRealEstateError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsRealEstateError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsSanctionsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsSanctionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsSanctionsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsSecuredLiabilitiesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsSecuredLiabilitiesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsSecuredLiabilitiesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsTendersRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsTendersError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsTendersError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsTrademarksRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export type GetCompaniesKrsByKrsTransportLicensesRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsTransportLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsTransportLicensesError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsWasteRegistryRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsWasteRegistryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsWasteRegistryError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompaniesKrsByKrsWebsiteFactsRequest = {
    /** KRS input is normalized by stripping non-digits and left-padding to 10 digits. */
    krs: string;
  };

  export class GetCompaniesKrsByKrsWebsiteFactsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompaniesKrsByKrsWebsiteFactsError> = [
      { on: 404, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
