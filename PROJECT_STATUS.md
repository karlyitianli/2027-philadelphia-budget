# ## Dec## Dec 27, 2026 (evening) - City logo, deep-blue buttons, orange accent

- Karl moved the official City of Philadelphia lockup (yellow bell + wordmark, from the Open Budget assets) to the top LEFT of the header, replacing the blue "P" mark; removed the top-right copy.
- New token `--color-covblue-dark: #0f4d90` (Karl). The "Budget report" nav link is the site's filled button in this deep blue (hover deepens to navy).
- Orange `#f99300` (Karl) now has a home: the Questions count badge in the sidebar (`bg-covorange`, navy text).

 27, 2026 (evening) - City logo, deep-blue buttons, orange accent

- Added the official City of Philadelphia lockup (yellow bell + wordmark, from the Open Budget assets) at the top right of the header; hidden below md so the mobile header stays clean.
- New token `--color-covblue-dark: #0f4d90` (Karl). The "Budget report" nav link is now the site's filled button in this deep blue (hover deepens to navy).
- Orange `#f99300` (Karl) now has a home: the Questions count badge in the sidebar (`bg-covorange`, navy text).

PROJECT_STATUS

## 2026-12-27 (v0.1, first build)

- **Fresh repo** cloned from the structure of karlyitianli/2027-vancouver-budget, rebuilt for Philadelphia. No fork, no Vancouver reskin: new data, new styling, chat beta stripped out (comes later).
- **Data**: `src/data/budget.ts` rewritten for the City of Philadelphia's adopted FY 2027 budget-in-brief (adopted June 2026; PDF `fy2027-budget-in-brief-approved.pdf`, printed page = PDF page − 3). Twenty questions in four groups (Basics, Where the money comes from, Where the money goes, What's changing), every claim cited to a printed page. One FY26 comparison (Police $874M) from the city's machine-readable dataset on OpenDataPhilly.
- **Styling**: City of Philadelphia design system — Open Sans body, Montserrat headings, Parks blue (#2176d2), Liberty Bell blue (#16457c), Fairmount green (#58c04d), light blue accents (#58c5f0, #bae0f8). New hero photo (Philadelphia skyline, dusk) and a new P favicon.
- **Charts**: revenue components donut (p. 8), obligations bar (p. 10), police FY26 vs FY27, and a new FY26-to-FY27 increase breakdown chart (p. 12) replacing Vancouver's tax-increase waterfall.
- **Stripped**: RAG chat beta (worker, evals, plans, ChatPanel), Google Analytics kept on Karl's own property pending his call.
- **Deploy**: GitHub Pages via the existing workflow, base path `/2027-philadelphia-budget/`, served from karls.design.

### Next

- Chart hover/legend polish and the audience-group question sets (homeowners, renters, business, city watchers, parents, students).
- RAG chat beta port, once the content settles.
- Analytics decision (keep Karl's GA tag or strip it).
