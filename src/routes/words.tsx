import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FIELDS, useCopy } from "@/components/site/copy";
import { SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/words")({ component: Words });

function Words() {
  const { t, setField, reset, overrides } = useCopy();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState("All");
  const pages = useMemo(() => ["All", ...new Set(FIELDS.map((field) => field.page))], []);
  const needle = query.trim().toLowerCase();
  const shown = FIELDS.filter((field) => {
    if (page !== "All" && field.page !== page) return false;
    if (!needle) return true;
    return (
      field.label.toLowerCase().includes(needle) ||
      field.page.toLowerCase().includes(needle) ||
      t(field.id).toLowerCase().includes(needle)
    );
  });
  const changedCount = FIELDS.filter(
    (field) => overrides[field.id] !== undefined && overrides[field.id] !== field.text,
  ).length;

  return (
    <SiteShell>
      <div className="border-b border-line bg-foam">
        <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">Wording</p>
          <h1 className="font-display mt-3 text-4xl text-teal-deep md:text-5xl">Every line on the site.</h1>
          <p className="mt-4 text-muted">
            Download the code, edit it on your computer, then upload the changed
            files in this chat. All of the words are in src/lib/copy.ts. The pages
            are in src/routes. I will save what you upload into the website.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {pages.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setPage(name)}
                className={`rounded-full px-3 py-2 text-sm ${page === name ? "bg-teal text-card" : "bg-card text-ink"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <label className="mt-4 grid gap-1 text-sm font-medium">
            Find a line
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-11 rounded-xl border border-line bg-card px-3 font-normal"
              placeholder="enzyme, brain, Fayuvi…"
            />
          </label>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted">
              {shown.length} lines{changedCount ? ` · ${changedCount} changed` : ""}
            </p>
            <a
              href="/sunforestx-source.zip"
              download="sunforestx-source.zip"
              className="inline-flex h-11 items-center rounded-full bg-teal px-5 font-medium text-card"
            >
              Download the code
            </a>
            <button type="button" onClick={reset} className="rounded-full border border-line bg-card px-4 py-2">
              Restore original wording
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-3xl gap-6 px-4 py-8 md:px-6">
        {shown.map((field) => {
          const value = t(field.id);
          const dirty = overrides[field.id] !== undefined && overrides[field.id] !== field.text;
          return (
            <label key={field.id} className="grid gap-2">
              <span className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-ink">{field.label}</span>
                <span className="text-xs text-muted">
                  {field.page}
                  {dirty ? " · edited" : ""}
                </span>
              </span>
              <textarea
                value={value}
                rows={Math.min(14, Math.max(2, Math.ceil(value.length / 90)))}
                onChange={(event) => setField(field.id, event.target.value)}
                className="w-full rounded-2xl border border-line bg-card px-3 py-2 text-sm leading-relaxed"
              />
            </label>
          );
        })}
      </div>
    </SiteShell>
  );
}
