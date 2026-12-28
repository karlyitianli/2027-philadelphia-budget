import { PDF_URL } from "@/data/budget";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <p>
          Data source:{" "}
          <a
            href={PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-covblue hover:underline"
          >
            FY 2027 Adopted Operating Budget in Brief, City of Philadelphia
          </a>{" "}
          (123-page PDF). Every number on this site is cited to a page.
        </p>
        <p>Independent project. Not affiliated with or endorsed by the City of Philadelphia.</p>
      </div>
    </footer>
  );
}
