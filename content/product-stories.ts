/**
 * Case studies of groups running Fabrik and FiBr together, written short:
 * the page shows them as visuals, so each point is a few words.
 * They are merged into `caseStudies` in content/customers.ts.
 *
 * Clients are described, not named. Outcomes are stated qualitatively; add
 * measured figures to `stats` only once the client has approved them.
 */
import type { CaseStudy } from "./customers";
import { storyPhotos } from "./story-photos";

type Short = {
  slug: string;
  /** Short headline, shown large. */
  title: string;
  industry: string;
  industrySlug: string;
  art: NonNullable<CaseStudy["story"]>["art"];
  chips: [string, string];
  client: string;
  summary: string;
  systems: string[];
  headline: CaseStudy["headline"];
  stats: CaseStudy["stats"];
  before: string[];
  now: string[];
  fabrik: string[];
  fibr: string[];
  /** Flow diagram: what comes out the other side. */
  result: string;
};

// The same four steps took every group live; only the detail differs.
const STEPS = [
  { title: "Connect", line: "Read-only access. Nothing replaced, nothing re-keyed." },
  { title: "Weave", line: "Workflows mapped into Fabrik, books into one ledger." },
  { title: "Clean", line: "History reconciled, every exception flagged." },
  { title: "Go live", line: "Work and transactions captured as they happen." },
];

const build = (s: Short): CaseStudy => ({
  slug: s.slug,
  title: s.title,
  industry: s.industry,
  industrySlug: s.industrySlug,
  client: s.client,
  products: ["Fabrik", "FiBr"],
  systems: s.systems,
  solution: "Fabrik + FiBr",
  headline: s.headline,
  stats: s.stats,
  summary: s.summary,
  challenge: s.before,
  built: [...s.fabrik.map((x) => `Fabrik: ${x}`), ...s.fibr.map((x) => `FiBr: ${x}`)],
  timeline: STEPS.map((st, i) => ({ phase: st.title, weeks: `Step ${i + 1}`, detail: st.line })),
  outcomes: s.now,
  story: { art: s.art, photo: s.art && storyPhotos[s.art], chips: s.chips, before: s.before, now: s.now, fabrik: s.fabrik, fibr: s.fibr, steps: STEPS, result: s.result },
});

export const productStories: CaseStudy[] = [
  {
    slug: "polymer-manufacturing-group",
    title: "From purchase order to cash, in one view.",
    industry: "Manufacturing",
    industrySlug: "manufacturing",
    art: "manufacturing",
    chips: ["PURCHASE ORDER · MATCHED TO GOODS RECEIVED", "MARGIN BY GRADE · LIVE"],
    client: "A polymer manufacturing group with several plants and legal entities",
    summary: "A polymer manufacturer runs purchasing, production and dispatch on Fabrik and its books on FiBr.",
    systems: ["Plant ERPs", "Excel trackers", "Bank feeds", "Finance inbox", "WhatsApp"],
    headline: { value: "PO to cash", label: "in one live view across every plant" },
    stats: [
      { value: "One view", label: "Across every plant and entity" },
      { value: "Review", label: "What month-end close became" },
      { value: "By grade", label: "Margin by product and customer" },
    ],
    before: ["Every plant on its own ERP and spreadsheets", "Margin known weeks after resin prices moved", "Month-end rebuilt by hand from every plant"],
    now: ["One view from purchase order to cash", "Close is a review, not a rebuild", "Margin by grade while there is time to act", "A commercial team focused on pricing and customers"],
    fabrik: ["Purchase, production and dispatch on one flow", "Safety and quality standards built into approvals", "Exceptions routed to the right owner"],
    fibr: ["Supplier invoices matched to POs and goods received", "Every plant reconciled into one group ledger", "Cash forecast for raw-material purchases"],
    result: "One live view, PO to cash",
  },
  {
    slug: "shipping-logistics-group",
    title: "Track money like you track cargo.",
    industry: "Shipping & Logistics",
    industrySlug: "logistics",
    art: "logistics",
    chips: ["CARRIER INVOICE · CAPTURED ON ARRIVAL", "CASH VIEW · EVERY CURRENCY"],
    client: "A freight and logistics group operating across several ports and countries",
    summary: "A freight group runs each job on Fabrik while FiBr captures carrier and agent costs as they land.",
    systems: ["Entity books", "Finance inbox", "WhatsApp", "Bank feeds", "Excel job trackers"],
    headline: { value: "As it lands", label: "every carrier and agent cost captured" },
    stats: [
      { value: "As it lands", label: "Carrier and agent costs captured" },
      { value: "One view", label: "Cash across entities and currencies" },
      { value: "Per job", label: "Every charge traced to its quote" },
    ],
    before: ["Carrier invoices arrived weeks after the shipment", "Costs matched to shipments only at month-end", "Disputed charges hard to trace to the quote"],
    now: ["Costs captured as invoices land", "Job profit visible while the job is open", "Disputes settled with everything in one place", "One cash view across currencies"],
    fabrik: ["Each job on one thread, quote to delivery", "Hand-offs between offices, agents and carriers tracked", "A dispute playbook with quote, job file and invoice"],
    fibr: ["Invoices captured from inbox and WhatsApp, in any currency", "Matched to quotes and to the bank", "One cash view, kept current"],
    result: "Every job's margin, live",
  },
  {
    slug: "trading-distribution-enterprise",
    title: "Buy in one currency, sell in another, see it all.",
    industry: "Trading & Distribution",
    industrySlug: "trading",
    art: "trading",
    chips: ["ORDER RELEASED · WITHIN CREDIT LIMIT", "MARGIN · ONE REPORTING CURRENCY"],
    client: "An import and distribution business buying overseas and selling across several markets",
    summary: "A trading house runs orders, credit and suppliers on Fabrik and its multi-currency books on FiBr.",
    systems: ["Accounting books", "Multi-currency bank feeds", "Finance inbox", "WhatsApp", "Excel"],
    headline: { value: "As trades happen", label: "margin in one reporting currency" },
    stats: [
      { value: "One currency", label: "Margin as trades happen" },
      { value: "On arrival", label: "Every supplier invoice captured" },
      { value: "Current", label: "Receivables and payables" },
    ],
    before: ["Margin moved with every exchange rate", "Supplier invoices waited in email and WhatsApp", "Receivables and payables in stale spreadsheets"],
    now: ["Margin in one currency, as trades happen", "Collections start earlier", "Credit decided on today's exposure", "Sales knows which customers make money"],
    fabrik: ["Orders checked against credit policy before release", "Supplier onboarding and purchase approvals on one flow", "Exceptions sent to the right approver"],
    fibr: ["Invoices captured the moment they arrive", "Payments matched across currencies", "Cash forecast in every currency"],
    result: "Margin as trades happen",
  },
  {
    slug: "automotive-dealer-group",
    title: "Every showroom and workshop, one set of numbers.",
    industry: "Automotive",
    industrySlug: "automotive",
    art: "dealership",
    chips: ["INTER-BRANCH TRANSFER · MATCHED", "SALES · SERVICE · PARTS"],
    client: "A multi-brand automotive group with dealerships, service centres and parts operations",
    summary: "An automotive group runs transfers and approvals on Fabrik and its branch books on FiBr.",
    systems: ["Branch ERPs", "Bank feeds", "Excel branch trackers", "Finance inbox"],
    headline: { value: "Same day", label: "visibility of every branch" },
    stats: [
      { value: "Same day", label: "Every branch visible" },
      { value: "Side by side", label: "Sales, service and parts" },
      { value: "Matched", label: "Transfers between branches" },
    ],
    before: ["Sales, service and parts in different places", "Inter-branch transfers hard to tie out", "Branch performance seen only after month-end"],
    now: ["One view across branch, brand and entity", "Sales, service and parts side by side", "Transfers matched", "Managers selling on this week's numbers"],
    fabrik: ["Vehicle and parts transfers on one flow", "Every hand-over recorded and approved", "Brand standards built into service and warranty"],
    fibr: ["Every branch and business line in one structure", "Transfers and bank lines reconciled", "Answers traced to the invoice behind them"],
    result: "Every branch, same day",
  },
  {
    slug: "ecommerce-brand",
    title: "From checkout to the bank, without the gap.",
    industry: "Ecommerce",
    industrySlug: "ecommerce",
    art: "ecommerce",
    chips: ["PAYOUT · MATCHED TO ITS ORDERS", "RESTOCK APPROVED · CASH CHECKED"],
    client: "A $25M ARR direct-to-consumer brand selling through its own online store",
    summary: "A D2C brand runs returns and restocks on Fabrik while FiBr matches every payout and forecasts cash.",
    systems: ["Shopify", "Stripe", "Bank feeds", "Email", "WhatsApp"],
    headline: { value: "$25M", label: "ARR brand, every payout matched to its orders" },
    stats: [
      { value: "Every payout", label: "Matched to orders, fees and refunds" },
      { value: "As sales happen", label: "Margin visible" },
      { value: "Planned", label: "Stock buys on a trusted forecast" },
    ],
    before: ["Payouts never matched orders line for line", "Margin known weeks after the sale", "Stock bought on a cash figure nobody trusted"],
    now: ["Every payout matched", "Margin as sales happen", "A forecast to plan stock on", "Spend moved to what pays back"],
    fabrik: ["Returns, refunds and escalations on one flow", "Service standards built in", "Restock approvals tied to stock and cash"],
    fibr: ["Payouts broken into orders, fees and refunds", "Sales and costs captured as they happen", "Cash forecast for the next stock purchase"],
    result: "Checkout to bank, matched",
  },
  {
    slug: "retail-group",
    title: "Every store. Every brand. One set of books.",
    industry: "Retail",
    industrySlug: "retail",
    art: "retail",
    chips: ["STORE TAKINGS · RECONCILED DAILY", "STOCK TRANSFER · APPROVED"],
    client: "A multi-brand retail group with stores across several locations",
    summary: "A retail group runs store routines on Fabrik while FiBr reconciles takings, suppliers and stock.",
    systems: ["Store POS", "Group ERP", "Bank feeds", "Finance inbox", "Excel"],
    headline: { value: "One set", label: "of books across every store and brand" },
    stats: [
      { value: "One set", label: "Of books, every store and brand" },
      { value: "Daily", label: "Takings reconciled to the bank" },
      { value: "By store", label: "Performance while the week is open" },
    ],
    before: ["Each store kept its own records", "Takings matched to the bank by hand, days later", "Store performance seen after month-end"],
    now: ["Takings, suppliers and stock in one live view", "Store performance in time to act", "The same standards in every store", "Area managers focused on sales"],
    fabrik: ["Opening, closing and transfers done one way", "Service and merchandising standards in daily routines", "Supplier orders on one flow"],
    fibr: ["Takings reconciled to cards and deposits", "Supplier invoices captured and matched", "Profit and cash across the group, live"],
    result: "One set of books",
  },
].map((s) => build(s as Short));
