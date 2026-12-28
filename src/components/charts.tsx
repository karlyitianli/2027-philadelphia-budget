import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { police, revenueSources, serviceSpend2027, taxSteps } from "@/data/budget";

const NAVY = "#16457c";
const BLUE = "#2176d2";
const GREEN = "#58c04d";
const SLICE_COLORS = [
  NAVY, BLUE, GREEN, "#7aa6c2", "#9db2c8", "#b9c6d4", "#c9d3dd", "#d6dde4", "#e0e6ec", "#e8edf2", "#eef1f5",
];

export function DonutBySource() {
  // Same interaction spec as the Vancouver explorer: tooltip copy stays black
  // for every section, and slices that are not hovered drop back in opacity so
  // the hovered one reads as the highlight.
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="w-full max-w-[340px]">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={revenueSources}
            dataKey="pct"
            nameKey="label"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={1}
            strokeWidth={0}
          >
            {revenueSources.map((r, i) => (
              <Cell
                key={r.label}
                fill={SLICE_COLORS[i % SLICE_COLORS.length]}
                opacity={hovered === null || hovered === i ? 1 : 0.35}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: unknown, name: unknown) => [`${String(value)}%`, String(name)] as [string, string]}
            itemStyle={{ color: "#0f172a" }}
            contentStyle={{ color: "#0f172a" }}
          />
        </PieChart>
      </ResponsiveContainer>
      </div>
      <ul className="w-full space-y-1.5 text-sm">
        {revenueSources.slice(0, 6).map((r, i) => (
          <li key={r.label} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-sm"
              style={{ backgroundColor: SLICE_COLORS[i % SLICE_COLORS.length] }}
            />
            <span className="flex-1 text-slate-700">{r.label}</span>
            <span className="font-semibold text-navy">{r.pct}%</span>
            <span className="w-16 text-right text-xs text-slate-500">${r.amount}M</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesBar() {
  // Karl, Dec 15: same hover spec as the donut — the hovered bar keeps full
  // opacity and every other bar drops back so the hovered one reads as the
  // highlight.
  const [hovered, setHovered] = useState<number | null>(null);
  const top = serviceSpend2027.slice(0, 10);
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={top} layout="vertical" margin={{ left: 8, right: 56 }}>
        <CartesianGrid horizontal={false} stroke="#eef2f7" />
        <XAxis type="number" hide domain={[0, 1450]} />
        <YAxis
          type="category"
          dataKey="label"
          width={215}
          tick={{ fontSize: 12, fill: "#334155" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip formatter={(value: unknown) => [`$${String(value)}M`, "FY27 adopted"] as [string, string]} />
        <Bar dataKey="amount" fill={NAVY} barSize={16} radius={[0, 4, 4, 0]}>
          {top.map((s, i) => (
            <Cell
              key={s.label}
              fill={s.label === "Police" ? BLUE : NAVY}
              opacity={hovered === null || hovered === i ? 1 : 0.35}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PoliceCompare() {
  // Same hover spec as the donut and ServicesBar: hovered bar full, the other
  // one dimmed.
  const [hovered, setHovered] = useState<number | null>(null);
  const data = [
    { label: "FY26 adopted", amount: police.y2026 },
    { label: "FY27 adopted", amount: police.y2027 },
  ];
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
      <ResponsiveContainer width="100%" height={240} className="max-w-[360px]">
        <BarChart data={data} margin={{ top: 24, left: 0, right: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#334155" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis hide domain={[0, 1050]} />
          <Tooltip formatter={(value: unknown) => [`$${String(value)}M`, "Police"] as [string, string]} />
          <Bar dataKey="amount" barSize={64} radius={[6, 6, 0, 0]}>
            <Cell
              fill="#9db2c8"
              opacity={hovered === null || hovered === 0 ? 1 : 0.35}
              onMouseEnter={() => setHovered(0)}
              onMouseLeave={() => setHovered(null)}
            />
            <Cell
              fill={NAVY}
              opacity={hovered === null || hovered === 1 ? 1 : 0.35}
              onMouseEnter={() => setHovered(1)}
              onMouseLeave={() => setHovered(null)}
            />
            <LabelList
              dataKey="amount"
              position="top"
              offset={10}
              formatter={(v: unknown) => `$${String(v)}M`}
              style={{ fontSize: 13, fontWeight: 700, fill: "#16457c" }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="rounded-lg bg-accent px-4 py-3 text-sm">
        <span className="font-bold text-navy">+${police.change}M</span>{" "}
        <span className="text-slate-600">(+{police.pct}%) over FY26</span>
      </div>
    </div>
  );
}

export function TaxWaterfall() {
  // How the $336M (4.9%) obligations increase is built (p. 12): horizontal
  // signed bars, increases in blue and decreases in green. Hover spec matches
  // the other charts: hovered bar full opacity, the rest dimmed.
  const [hovered, setHovered] = useState<number | null>(null);
  const data = taxSteps.map((s) => ({ label: s.label, delta: s.value }));
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 72 }}>
        <CartesianGrid horizontal={false} stroke="#eef2f7" />
        <XAxis type="number" domain={[-90, 150]} hide />
        <YAxis
          type="category"
          dataKey="label"
          width={200}
          tick={{ fontSize: 12, fill: "#334155" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          formatter={(value: unknown) =>
            [
              `${Number(value) < 0 ? "\u2212" : "+"}$${Math.abs(Number(value))}M`,
              "FY26 to FY27",
            ] as [string, string]
          }
        />
        <Bar dataKey="delta" barSize={16} radius={[0, 4, 4, 0]}>
          {data.map((d, i) => (
            <Cell
              key={d.label}
              fill={d.delta < 0 ? GREEN : BLUE}
              opacity={hovered === null || hovered === i ? 1 : 0.35}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
          <LabelList
            dataKey="delta"
            position="right"
            formatter={(v: unknown) => {
              const n = Number(v);
              return n < 0 ? `\u2212$${Math.abs(n)}M` : `+$${n}M`;
            }}
            style={{ fontSize: 12, fontWeight: 700, fill: "#16457c" }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
