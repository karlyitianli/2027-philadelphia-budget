// All figures come from the City of Philadelphia's adopted FY 2027
// Operating Budget in Brief (123-page PDF), published July 2026.
// Page numbers are the printed page numbers shown in the document footer.
// One FY26 comparison figure (Police) comes from the City's machine-readable
// budget dataset on OpenDataPhilly (the adopted budget-in-brief parsed to CSV).
export const PDF_URL =
  "https://www.phila.gov/media/20260710132645/fy2027-budget-in-brief-approved.pdf";
export const BUDGET_PAGE_URL =
  "https://www.phila.gov/departments/office-of-the-director-of-finance/financial-reports/";

// The PDF's first 3 pages are covers and section art with no printed page
// number, so printed page N sits on physical PDF page N + 3. #page= anchors
// take physical pages, hence the offset.
export const PDF_PAGE_OFFSET = 3;
export const pdfUrlForPage = (page: number) =>
  `${PDF_URL}#page=${page + PDF_PAGE_OFFSET}`;

export type Cite = { label: string; page: string };

export const citeText = (c: Cite) =>
  `${c.label}, ${c.page}`;

const B = "FY 2027 Adopted Operating Budget in Brief, City of Philadelphia";
export const P = {
  cover: { label: B, page: "cover" } as Cite,
  intro: { label: B, page: "p. 2" } as Cite,
  fiscal: { label: B, page: "p. 3" } as Cite,
  revCompare: { label: B, page: "p. 7" } as Cite,
  revComponents: { label: B, page: "p. 8" } as Cite,
  wageTax: { label: B, page: "p. 9" } as Cite,
  obligationsPie: { label: B, page: "p. 10" } as Cite,
  byType: { label: B, page: "p. 11" } as Cite,
  summary: { label: B, page: "p. 12" } as Cite,
  toc: { label: B, page: "Table of contents" } as Cite,
};

export const totals = {
  gfSpend: { label: "General Fund obligations", display: "$7.13B", amount: 7134 },
  gfRevenue: { label: "General Fund revenue", display: "$6.58B", amount: 6578 },
};

export type RevenueSource = { label: string; pct: number; amount: number };

// General Fund revenue components, FY 2027 adopted (p. 8). Percentages as
// printed; they sum to 99.9% because the document rounds each line.
export const revenueSources: RevenueSource[] = [
  { label: "Wage, Earnings & Net Profits Tax (City)", pct: 33.1, amount: 2179 },
  { label: "Real Estate Tax", pct: 15.4, amount: 1012 },
  { label: "Business Income & Receipts Tax", pct: 12.3, amount: 806 },
  { label: "PICA City Account (wage tax share)", pct: 12.1, amount: 797 },
  { label: "Local non-tax revenue", pct: 6.6, amount: 435 },
  { label: "Other governments & public agencies", pct: 6.6, amount: 435 },
  { label: "Real Estate Transfer Tax", pct: 5.7, amount: 377 },
  { label: "Sales Tax", pct: 5.2, amount: 342 },
  { label: "Philadelphia Beverage Tax", pct: 1.1, amount: 73 },
  { label: "Payments from other City funds", pct: 1.0, amount: 66 },
  { label: "Other taxes", pct: 0.8, amount: 55 },
];

export type ServiceSpend = { label: string; amount: number };

// General Fund obligations, FY 2027 adopted (p. 10), largest first.
// "All other" collects every department and item outside the named groups;
// internal support agencies are Finance, OIT, Labor, Law, Personnel,
// Procurement, Revenue, Public Property and the CAO (footnote, p. 10).
export const serviceSpend2027: ServiceSpend[] = [
  { label: "All other", amount: 1330 },
  { label: "Other employee benefits", amount: 983 },
  { label: "Police", amount: 935 },
  { label: "Pensions", amount: 857 },
  { label: "Fire", amount: 464 },
  { label: "Sinking fund (debt)", amount: 422 },
  { label: "Internal support agencies", amount: 405 },
  { label: "Prisons", amount: 324 },
  { label: "Other criminal justice", amount: 308 },
  { label: "Human Services", amount: 235 },
  { label: "Public Health / DBHIDS", amount: 191 },
  { label: "Sanitation", amount: 190 },
  { label: "City SEPTA subsidy", amount: 135 },
  { label: "Federal reserve", amount: 91 },
  { label: "Parks & Recreation", amount: 89 },
  { label: "Fleet purchase & maintenance", amount: 76 },
  { label: "Rentals & leases", amount: 62 },
  { label: "Utilities", amount: 37 },
];

export type WaterfallStep = {
  label: string;
  value: number;
  kind: "start" | "down" | "up" | "total";
};

// How the FY27 obligations grew $336M (4.9%) over the FY26 estimate,
// category by category (p. 12). Values in $ millions.
export const taxSteps: WaterfallStep[] = [
  { label: "Employee benefits", value: 116.3, kind: "up" },
  { label: "Advances & reserves", value: 121.0, kind: "up" },
  { label: "Payroll", value: 68.5, kind: "up" },
  { label: "Purchase of services", value: 67.3, kind: "up" },
  { label: "Debt service", value: 32.7, kind: "up" },
  { label: "Materials & equipment", value: 4.2, kind: "up" },
  { label: "Contributions & indemnities", value: -13.5, kind: "down" },
  { label: "Payments to other funds", value: -60.7, kind: "down" },
];

export const police = { y2026: 874, y2027: 935, change: 61, pct: 7 };

// Reserves the city carries into FY27 (p. 3). The budget-stabilization
// reserve grows to $290M in FY27 and roughly $345M over the five-year plan;
// a separate $91M reserve absorbs federal policy changes.
export const capital = {
  bsrf: 290,
  federalReserve: 91,
  fundBalance: 364.6,
  totalReserves: 745.8,
  gfoaTarget: 17,
  cityTarget: "6-8",
};

export type Question = {
  id: string;
  num: number;
  group: string;
  groupLabel: string;
  title: string;
  blurb: string;
  variant:
    | "overview"
    | "process"
    | "donut"
    | "rates"
    | "services"
    | "police"
    | "capital"
    | "waterfall"
    | "new"
    | "facts"
    | "checks";
  body: string[];
  rows?: QuestionRow[];
  checks?: string[];
  cites: Cite[];
};
export type QuestionRow = {
  label: string;
  value: string;
  note?: string;
  emphasis?: boolean;
};
export const GROUPS = [
  { id: "basics", label: "Basics" },
  { id: "in", label: "Where the money comes from" },
  { id: "out", label: "Where the money goes" },
  { id: "change", label: "What's changing" },
] as const;

export const questions: Question[] = [
  {
    id: "q1",
    num: 1,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "What is the Philadelphia budget?",
    blurb: "A $7.13B General Fund, adopted by Council in June 2026",
    variant: "overview",
    body: [
      "The FY 2027 operating budget pays for the services the City runs every day: police and fire, sanitation, prisons, human services, parks, health and more. Mayor Cherelle L. Parker's administration calls it the \u201cOne Philly, One Future\u201d budget, and City Council adopted it in June 2026. It took effect July 1, 2026 and runs through June 30, 2027.",
      "The headline numbers on this site are General Fund numbers. The General Fund is the City's main operating fund; other funds (water, grants, the health plan and more) are budgeted alongside it.",
    ],
    cites: [P.cover, P.summary, P.obligationsPie],
  },
  {
    id: "q2",
    num: 2,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "Who decides the budget?",
    blurb: "The Mayor proposes; Council adopts by June 30",
    variant: "process",
    body: [
      "The Mayor proposes a budget to City Council each spring. Council holds hearings, amends the proposal, and must adopt a final budget by June 30, when the fiscal year ends. The FY 2027 budget was adopted by Council in June 2026, per the document's own cover.",
      "Philadelphia's fiscal year runs July 1 through June 30, so the \u201cFY 2027\u201d budget mostly covers calendar 2026-27, not 2027.",
    ],
    cites: [P.cover, P.intro],
  },
  {
    id: "q3",
    num: 3,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "Why is Philadelphia's budget different from most cities'?",
    blurb: "It is both a city and a county, with a weak tax base",
    variant: "facts",
    body: [
      "Philadelphia is both a city and a county, so it pays for services that are typically county responsibilities elsewhere, like health and human services. The document also points to the city's persistently high poverty rate: elevated service demand, supported by a relatively weak tax base.",
      "A state authority, PICA, also sits between the city and part of its wage tax; see the wage tax answer.",
    ],
    rows: [
      { label: "Structure", value: "City + county", note: "pays for both levels of government services" },
      { label: "Fiscal year", value: "July 1 - June 30", note: "FY27 runs July 1, 2026 to June 30, 2027" },
      { label: "PICA", value: "State oversight board", note: "remits part of the wage tax back to the City" },
    ],
    cites: [P.intro, P.revComponents],
  },
  {
    id: "q-funds",
    num: 4,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "What funds does the budget cover?",
    blurb: "The General Fund plus water, grants, health and more",
    variant: "facts",
    body: [
      "The General Fund is the main operating budget and the focus of this site. The budget-in-brief also summarizes a set of smaller operating funds, each with its own revenue and obligations tables.",
    ],
    rows: [
      { label: "Water Fund", value: "Water and sewer operations" },
      { label: "County Liquid Fuels Tax Fund", value: "State gas-tax money for streets" },
      { label: "Special Gasoline Tax Fund", value: "Fuel-tax funded operations" },
      { label: "HealthChoices Behavioral Health Fund", value: "Medicaid behavioral health" },
      { label: "Hotel Room Rental Tax Fund", value: "Hotel tax, tourism and cultural funding" },
      { label: "Grants Revenue Fund", value: "State and federal grants" },
    ],
    cites: [P.toc],
  },
  {
    id: "q5",
    num: 5,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "What are the primary sources of the budget?",
    blurb: "Wage tax 33%, property tax 15%, BIRT 12%",
    variant: "donut",
    body: [
      "Local taxes dominate. The wage, earnings and net profits tax is the single largest source at 33.1% of General Fund revenue, followed by the real estate tax at 15.4% and the business income and receipts tax at 12.3%. Taxes in total make up 73.6% of the $6.58B General Fund.",
      "The PICA City Account (12.1%) is the share of the wage tax that flows through the state's pension-board authority back to the city; see the wage tax answer.",
    ],
    cites: [P.revComponents, P.revCompare],
  },
  {
    id: "q6",
    num: 6,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much wage tax does Philadelphia collect?",
    blurb: "$2.98B combined in FY27, up 4.4% over FY26",
    variant: "facts",
    body: [
      "Combined City and PICA wage, earnings and net profits tax revenue is $2,975.8 million in FY27, up 4.4% from FY26. The city's own share is $2,178.9 million (33.1% of General Fund revenue); the rest flows through the PICA City Account, $796.9 million, which is wage tax collected and remitted to the City through the state authority after its administrative costs.",
    ],
    rows: [
      { label: "Combined City + PICA wage & net profits", value: "$2.98B", note: "+4.4% over FY26 (p. 9)" },
      { label: "City wage, earnings & net profits tax", value: "$2.18B", note: "33.1% of General Fund revenue (p. 8)" },
      { label: "PICA City Account", value: "$0.80B", note: "12.1% of General Fund revenue (p. 8)" },
    ],
    cites: [P.wageTax, P.revCompare],
  },
  {
    id: "q7",
    num: 7,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much property tax revenue does the city get?",
    blurb: "$1.01B, up 9.7% - the largest jump of the major taxes",
    variant: "facts",
    body: [
      "The real estate tax brings in $1,011.9 million in FY27, 15.4% of General Fund revenue. That is up 9.74% from FY26, the largest percentage jump among the major taxes (wage tax grows 4.4%, business tax 3.5%).",
      "Tax rates themselves are set by ordinance, not in this document; this document shows the revenue each tax is budgeted to collect.",
    ],
    rows: [
      { label: "FY27 real estate tax revenue", value: "$1.01B", note: "15.4% of General Fund revenue" },
      { label: "Change from FY26", value: "+9.7%", note: "largest jump of the major taxes" },
    ],
    cites: [P.revCompare, P.revComponents],
  },
  {
    id: "q8",
    num: 8,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "What is the beverage (soda) tax?",
    blurb: "$72.5M, 1.1% of General Fund revenue",
    variant: "facts",
    body: [
      "The Philadelphia Beverage Tax is budgeted to collect $72.5 million in FY27, 1.1% of General Fund revenue, up 2.2% from FY26. It is a small slice of a big pie: the city's three biggest taxes (wage, real estate, business income and receipts) together bring in about 61% of General Fund revenue.",
    ],
    rows: [
      { label: "FY27 beverage tax", value: "$72.5M", note: "+2.2% over FY26" },
      { label: "Share of General Fund revenue", value: "1.1%" },
    ],
    cites: [P.revCompare, P.revComponents],
  },
  {
    id: "q9",
    num: 9,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much comes from the state and federal government?",
    blurb: "$435M, or 6.6% of General Fund revenue",
    variant: "facts",
    body: [
      "Other governments and public agencies contribute $435.2 million in FY27, 6.6% of General Fund revenue. Most of it is state money ($338.6M); the federal piece is small ($30.4M), plus Philadelphia Gas Works ($18M) and other agencies and adjustments ($48.2M).",
      "Philadelphia is unusually self-reliant: local taxes fund roughly three quarters of the General Fund, and the document flags potential federal grant reductions as a risk to watch.",
    ],
    rows: [
      { label: "State", value: "$338.6M" },
      { label: "Federal", value: "$30.4M" },
      { label: "Philadelphia Gas Works", value: "$18.0M" },
      { label: "Other agencies & adjustments", value: "$48.2M" },
      { label: "Total", value: "$435.2M", note: "6.6% of General Fund revenue", emphasis: true },
    ],
    cites: [P.revComponents, P.intro],
  },
  {
    id: "q10",
    num: 10,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "What is the budget going towards?",
    blurb: "Police $935M is the largest single department",
    variant: "services",
    body: [
      "The General Fund's $7.13B in obligations is spent across public safety, human services, health, streets and the fixed costs of running a workforce. Police is the largest single department at $935M, followed by Fire ($464M), Prisons ($324M) and the other criminal-justice agencies ($308M).",
      "The chart also shows the fixed costs that sit beside departments: employee benefits ($983M), pensions ($857M) and the sinking fund for debt ($422M). \u201cAll other\u201d collects every department and item outside the named groups.",
    ],
    cites: [P.obligationsPie],
  },
  {
    id: "q11",
    num: 11,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "How much is the police budget?",
    blurb: "$935M in FY27, up $61M (7%) from FY26",
    variant: "police",
    body: [
      "The General Fund obligates $935 million to Police in FY27, about 13% of the total. That is up from $874 million in FY26 (the City's machine-readable budget data for the adopted FY26 budget), a $61 million or 7% increase.",
    ],
    cites: [P.obligationsPie],
  },
  {
    id: "q12",
    num: 12,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "What does the city spend on its own workforce?",
    blurb: "$4.31B, 60.5% of obligations",
    variant: "facts",
    body: [
      "Personnel costs dominate: payroll ($2,475M), other employee benefits ($982M) and pensions ($857M) add to $4.31 billion, 60.5% of all anticipated obligations. Purchase of services and contracts is the next largest type at $1,646M.",
    ],
    rows: [
      { label: "Payroll", value: "$2,475M" },
      { label: "Other employee benefits", value: "$982M" },
      { label: "Pensions", value: "$857M" },
      { label: "Total personnel costs", value: "$4.31B", note: "60.5% of obligations", emphasis: true },
      { label: "Purchase of services (contracts, leases)", value: "$1,646M" },
    ],
    cites: [P.byType],
  },
  {
    id: "q13",
    num: 13,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "How much goes to debt service?",
    blurb: "$232M debt service, plus a $422M sinking fund",
    variant: "facts",
    body: [
      "Debt service is budgeted at $232.2 million in FY27, up 16.4% from FY26, and the sinking fund that sets money aside for debt and other obligations is $422 million. The document warns of a $64 million debt-service spike in FY29 from a legacy pension obligation bond balloon payment, which is one reason the city's reserves dip that year.",
    ],
    rows: [
      { label: "FY27 debt service", value: "$232M", note: "+16.4% over FY26" },
      { label: "Sinking fund", value: "$422M" },
      { label: "FY29 spike", value: "~$64M", note: "pension obligation bond balloon payment" },
    ],
    cites: [P.byType, P.summary, P.fiscal],
  },
  {
    id: "q14",
    num: 14,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "Does the city help fund SEPTA?",
    blurb: "A $135M city SEPTA subsidy in the General Fund",
    variant: "facts",
    body: [
      "Yes. The General Fund obligations pie shows a $135 million City SEPTA subsidy, transit operating support that sits alongside the city's own service lines.",
    ],
    rows: [
      { label: "City SEPTA subsidy", value: "$135M", note: "General Fund obligations, FY27" },
    ],
    cites: [P.obligationsPie],
  },
  {
    id: "q15",
    num: 15,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "Does Philadelphia run a deficit?",
    blurb: "A projected $556M FY27 gap, covered by prior-year savings",
    variant: "facts",
    body: [
      "Yes, on purpose. The FY27 plan projects $6.58B of revenue against $7.13B of obligations, a $556.3 million operating deficit. The city covers it by drawing down prior-year savings: the cumulative fund balance falls from $884.4 million to $364.6 million, about 5.5% of projected revenues.",
      "That drawdown is planned, not accidental; the city projects the fund balance bottoming out in FY29 and rebuilding to $107.4 million by FY31. Even counting all reserves, the city meets its own 6-8% reserve target but stays below the 17% the GFOA recommends.",
    ],
    rows: [
      { label: "FY27 operating deficit", value: "$556M", note: "before prior-year adjustments" },
      { label: "Fund balance, end of FY27", value: "$364.6M", note: "5.5% of projected revenues" },
      { label: "Fund balance, end of FY26", value: "$884.4M" },
    ],
    cites: [P.summary, P.fiscal],
  },
  {
    id: "q16",
    num: 16,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "Why is the budget bigger than last year's?",
    blurb: "+$336M (4.9%), led by benefits and reserves",
    variant: "waterfall",
    body: [
      "General Fund obligations grow $336 million, from $6.80B (FY26 estimate) to $7.13B (FY27 adopted), about 4.9%. The largest pushes are employee benefits (+$116M) and a new advances-and-reserves line (+$121M), followed by payroll (+$69M) and purchase of services (+$67M). Two lines shrink: payments to other funds (\u2212$61M) and contributions and indemnities (\u2212$13M).",
    ],
    cites: [P.summary],
  },
  {
    id: "q17",
    num: 17,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "What is the mayor's priorities plan?",
    blurb: "Five pillars across the FY27-31 five-year plan",
    variant: "new",
    body: [
      "The FY27 budget opens the FY27-31 Five Year Plan, built to make Philadelphia \u201cthe safest, cleanest, and greenest big city in America, with access to economic opportunity for all.\u201d The plan organizes investment under five pillars.",
    ],
    cites: [P.intro],
  },
  {
    id: "q18",
    num: 18,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "What happened to the federal stimulus money?",
    blurb: "ARPA's $1.4B is spent; the backstop is gone",
    variant: "facts",
    body: [
      "American Rescue Plan Act relief funds are gone. The city spent its full $1.4 billion by the U.S. Treasury's December 2024 deadline, so the federal backstop that supported city operations no longer exists, and the document calls the resulting outlook the most uncertain the city has faced since before ARPA.",
    ],
    rows: [
      { label: "ARPA funds", value: "$1.4B", note: "fully spent by December 2024" },
      { label: "Availability", value: "Ended", note: "no longer available to support operations" },
    ],
    cites: [P.fiscal],
  },
  {
    id: "q19",
    num: 19,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "How much is set aside in reserves?",
    blurb: "$745.8M all-in, meeting the city's 6-8% target",
    variant: "capital",
    body: [
      "The city carries a budget-stabilization reserve that grows to $290 million in FY27 and roughly $345 million over the plan, plus a reestablished $91 million reserve for federal policy changes. Counting the fund balance, total reserves are $745.8 million in FY27.",
      "Reserves dip to about $495 million in FY29, driven by the pension obligation bond balloon payment, then rebuild to $543.2 million by FY31. The plan meets the city's internal 6-8% reserve target in every year, but stays below the 17% the GFOA recommends.",
    ],
    cites: [P.fiscal],
  },
  {
    id: "q20",
    num: 20,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "Are benefit costs growing faster than revenue?",
    blurb: "Fringe +60.3% by FY31; revenue +11.5%",
    variant: "facts",
    body: [
      "Yes, sharply. Over the five-year plan, non-pension fringe benefits (healthcare above all) are projected to grow 60.3%, while total revenues grow 11.5%. The document calls this out as the squeeze on discretionary funding: fixed and inflexible costs rising much faster than the money coming in.",
    ],
    rows: [
      { label: "Non-pension fringe, FY25 to FY31", value: "+60.3%" },
      { label: "Total revenue, FY25 to FY31", value: "+11.5%" },
    ],
    cites: [P.fiscal],
  },
];

// FY27 plan priorities (p. 2), shown with the "new" variant.
export const whatIsNew = [
  "Five pillars: public safety, clean and green, economic opportunity, housing, and education",
  "H.O.M.E. Initiative accelerated: create or preserve 30,000 units of new and existing housing",
  "A wellness ecosystem of recovery, safe haven and supportive housing, with continuity of care",
  "Workforce development, access to City employment and financial empowerment for Philadelphians",
  "Budget Stabilization Reserve grows to $290M in FY27 (p. 3)",
  "A $91M federal policy reserve, reestablished for federal changes (p. 3)",
];
