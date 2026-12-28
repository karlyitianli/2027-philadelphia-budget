import { describe, expect, it } from "vitest";
import {
  capital,
  police,
  questions,
  revenueSources,
  serviceSpend2027,
  taxSteps,
  totals,
  GROUPS,
  pdfUrlForPage,
  whatIsNew,
} from "@/data/budget";

describe("budget data", () => {
  it("revenue percentages land near 100% (the document rounds)", () => {
    const sum = revenueSources.reduce((acc, r) => acc + r.pct, 0);
    expect(Math.abs(sum - 100)).toBeLessThan(0.5);
  });

  it("revenue amounts round-trip to the General Fund total", () => {
    const sum = revenueSources.reduce((acc, r) => acc + r.amount, 0);
    expect(Math.abs(sum - totals.gfRevenue.amount)).toBeLessThan(10);
  });

  it("obligations by group are sorted and sum to the total", () => {
    const amounts = serviceSpend2027.map((s) => s.amount);
    for (let i = 1; i < amounts.length; i++) {
      expect(amounts[i - 1]).toBeGreaterThanOrEqual(amounts[i]);
    }
    const sum = serviceSpend2027.reduce((acc, s) => acc + s.amount, 0);
    expect(sum).toBe(totals.gfSpend.amount);
  });

  it("the increase breakdown nets to the $336M jump", () => {
    const sum = taxSteps.reduce((acc, s) => acc + s.value, 0);
    expect(Math.abs(sum - 335.8)).toBeLessThan(0.5);
  });

  it("police change matches its endpoints", () => {
    expect(police.change).toBe(police.y2027 - police.y2026);
    expect(police.pct).toBe(Math.round((police.change / police.y2026) * 100));
  });

  it("reserves add up", () => {
    expect(
      Math.abs(
        capital.bsrf + capital.federalReserve + capital.fundBalance - capital.totalReserves,
      ),
    ).toBeLessThan(0.5);
  });

  it("every question belongs to a known group and cites a page", () => {
    const ids = GROUPS.map((g) => g.id as string);
    for (const q of questions) {
      expect(ids).toContain(q.group);
      expect(q.cites.length).toBeGreaterThan(0);
      expect(q.title.length).toBeGreaterThan(0);
      expect(q.blurb.length).toBeGreaterThan(0);
    }
  });

  it("every question carries a body and a variant", () => {
    for (const q of questions) {
      expect(q.body.length).toBeGreaterThan(0);
      expect(q.variant).toBeTruthy();
    }
  });

  it("whatIsNew is populated", () => {
    expect(whatIsNew.length).toBeGreaterThan(3);
  });

  it("printed pages map onto physical PDF pages", () => {
    expect(pdfUrlForPage(1)).toContain("#page=4");
  });
});
