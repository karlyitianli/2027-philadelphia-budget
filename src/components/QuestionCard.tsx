import type { ReactNode } from "react";
import { Check } from "lucide-react";
import {
  PDF_URL,
  pdfUrlForPage,
  questions,
  revenueSources,
  taxSteps,
  totals,
  whatIsNew,
  capital,
  type Question,
} from "@/data/budget";
import { DonutBySource, PoliceCompare, ServicesBar, TaxWaterfall } from "./charts";

function StatCard({
  label,
  value,
  note,
  accent,
}: {
  label: string;
  value: string;
  note: string;
  accent: string;
}) {
  return (
    <div className="min-w-0 flex-1 rounded-lg bg-page p-4" style={{ borderTop: `3px solid ${accent}` }}>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-3xl font-extrabold text-navy">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{note}</div>
    </div>
  );
}

function SourceLine({ cites }: { cites: Question["cites"] }) {
  const firstPage = (page: string) => {
    const m = page.match(/\d+/);
    return m ? Number(m[0]) : null;
  };
  return (
    <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
      Source: {cites[0]?.label}{" "}
      {cites.map((c, i) => {
        const n = firstPage(c.page);
        return (
        <span key={`${c.page}-${i}`}>
          {i > 0 && <span className="text-slate-300"> · </span>}
          <a
            href={n ? pdfUrlForPage(n) : PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-covblue hover:underline"
          >
            {c.page}
          </a>
        </span>
        );
      })}
    </p>
  );
}

function Overview() {
  const t = totals;
  const revPct = Math.round((t.gfRevenue.amount / t.gfSpend.amount) * 100);
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <StatCard label={t.gfSpend.label} value={t.gfSpend.display} note="FY27 adopted, all obligations" accent="#2176d2" />
        <StatCard label={t.gfRevenue.label} value={t.gfRevenue.display} note="FY27 adopted revenue" accent="#58c04d" />
      </div>
      <div className="space-y-2 text-xs text-slate-500">
        <div>
          <div className="h-6 rounded bg-navy" style={{ width: "100%" }} />
          <div className="mt-1">Obligations &middot; $7.13B</div>
        </div>
        <div>
          <div className="h-6 rounded bg-covgreen" style={{ width: `${revPct}%` }} />
          <div className="mt-1">Revenue &middot; $6.58B &middot; a $556M planned draw on prior-year savings</div>
        </div>
      </div>
    </div>
  );
}

function Process() {
  const steps = [
    {
      n: 1,
      title: "The Mayor proposes",
      text: "Mayor Cherelle L. Parker's office drafts the budget and presents it to City Council each spring.",
    },
    {
      n: 2,
      title: "Council adopts",
      text: "Council holds hearings, amends the proposal, and adopts a final budget by June 30. The FY27 budget was adopted in June 2026 and took effect July 1.",
    },
  ];
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {steps.map((s) => (
        <div key={s.n} className="flex-1 rounded-lg bg-page p-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
            {s.n}
          </div>
          <div className="mt-2 font-bold text-navy">{s.title}</div>
          <div className="mt-1 text-sm text-slate-600">{s.text}</div>
        </div>
      ))}
    </div>
  );
}

function RateRow({ label, value, note, emphasis }: { label: string; value: string; note?: string; emphasis?: boolean }) {
  return (
    <div
      className={`flex flex-col items-start gap-0.5 rounded-lg px-3 py-2 sm:flex-row sm:items-baseline sm:justify-between ${
        emphasis ? "bg-accent" : ""
      }`}
    >
      <div className="text-sm text-slate-700">
        {label}
        {note ? <span className="ml-2 text-xs text-slate-400">{note}</span> : null}
      </div>
      <div className={`text-lg font-extrabold ${emphasis ? "text-covgreen-text" : "text-navy"}`}>{value}</div>
    </div>
  );
}

function Rates({ q }: { q: Question }) {
  // Generic rows renderer: every "rates" question supplies its own rows.
  return (
    <div className="space-y-1">
      {(q.rows ?? []).map((r) => (
        <RateRow
          key={r.label}
          label={r.label}
          value={r.value}
          note={r.note}
          emphasis={r.emphasis}
        />
      ))}
    </div>
  );
}

function Facts({ q }: { q: Question }) {
  return (
    <div className="space-y-1">
      {(q.rows ?? []).map((r) => (
        <RateRow
          key={r.label}
          label={r.label}
          value={r.value}
          note={r.note}
          emphasis={r.emphasis}
        />
      ))}
    </div>
  );
}

function Checks({ q }: { q: Question }) {
  return (
    <ul className="space-y-2">
      {(q.checks ?? []).map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-covgreen" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Services() {
  return <ServicesBar />;
}

function Police() {
  return <PoliceCompare />;
}

function Capital() {
  // FY27 reserves (p. 3): the stabilization reserve, the federal policy
  // reserve, and the all-in total including the fund balance.
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <StatCard label="Budget Stabilization Reserve" value={`$${capital.bsrf}M`} note="Grows to roughly $345M over the plan" accent="#2176d2" />
        <StatCard label="Federal policy reserve" value={`$${capital.federalReserve}M`} note="New for federal changes" accent="#58c04d" />
        <StatCard label="Total reserves" value={`$${capital.totalReserves}M`} note="Including the $364.6M fund balance" accent="#16457c" />
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">Meets the city's 6-8% reserve target</span>
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">Below the GFOA's 17% recommendation</span>
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">Dips to ~$495M in FY29, then rebuilds</span>
      </div>
    </div>
  );
}

function Waterfall() {
  return <TaxWaterfall />;
}

function New() {
  return (
    <ul className="space-y-2">
      {whatIsNew.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-covgreen" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Variant({ q }: { q: Question }) {
  const map: Record<Question["variant"], () => ReactNode> = {
    overview: Overview,
    process: Process,
    donut: DonutBySource,
    rates: () => <Rates q={q} />,
    services: Services,
    police: Police,
    capital: Capital,
    waterfall: Waterfall,
    new: New,
    facts: () => <Facts q={q} />,
    checks: () => <Checks q={q} />,
  };
  const Render = map[q.variant];
  return <Render />;
}

export function QuestionCard({ q }: { q: Question }) {
  return (
    <article
      id={q.id}
      className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
    >
      <div className="flex items-baseline justify-between">
        <div className="text-xs font-bold uppercase tracking-wider text-covgreen">
          {q.groupLabel}
        </div>
        <div className="text-xs text-slate-400">Question {q.num} of {questions.length}</div>
      </div>
      <h2 className="mt-2 text-xl font-extrabold text-navy sm:text-2xl">{q.title}</h2>
      {q.body.map((p) => (
        <p key={p.slice(0, 24)} className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          {p}
        </p>
      ))}
      <div className="mt-5">
        <Variant q={q} />
      </div>
      <SourceLine cites={q.cites} />
    </article>
  );
}

export { revenueSources, taxSteps };
