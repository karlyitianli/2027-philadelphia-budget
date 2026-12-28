# FY 2027 Philadelphia Budget Explorer

Plain-language answers to questions about the City of Philadelphia's adopted
FY 2027 operating budget, every number cited to a page of the official budget
document.

Live: https://karls.design/2027-philadelphia-budget/

## What it is

A single-page React site that walks through the City of Philadelphia's
123-page [FY 2027 Adopted Operating Budget in Brief](https://www.phila.gov/media/20260710132645/fy2027-budget-in-brief-approved.pdf),
adopted by City Council in June 2026. Twenty questions cover the basics, where
the money comes from, where it goes, and what is changing. Every claim carries
a citation that deep-links to the printed page of the source PDF.

Styling follows the City of Philadelphia's own web design system: Open Sans
for body text, Montserrat for headlines, and the City's colors (Parks blue,
Liberty Bell blue, Fairmount green).

## Source data

- Primary source: the adopted budget-in-brief PDF, mined by page. Printed page
  N sits on physical PDF page N + 3.
- FY26 comparison for Police: the City's machine-readable budget dataset on
  [OpenDataPhilly](https://opendataphilly.org/datasets/acouch-philadelphia-budget-site),
  the adopted budget-in-brief parsed to CSV.

All content lives in `src/data/budget.ts`. Question pages, charts and tests
read from that one file.

## Development

```bash
npm install
npm run dev      # local dev server
npm test         # vitest data checks
npm run build    # production build (base path /2027-philadelphia-budget/)
```

Deploys to GitHub Pages on push to main via `.github/workflows/deploy.yml`.

## Status

See [PROJECT_STATUS.md](PROJECT_STATUS.md).

Independent project. Not affiliated with or endorsed by the City of
Philadelphia.
