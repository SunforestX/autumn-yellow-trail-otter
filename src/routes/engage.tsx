import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/engage")({ component: Engage });

function Engage() {
  const { t } = useCopy();
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const interests = ["en.i1", "en.i2", "en.i3", "en.i4", "en.i5"];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      "SunforestX Therapeutics — introduction",
      `Organisation: ${data.get("org") || "—"}`,
      `Interest: ${data.get("interest") || "—"}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");
    setNote(text);
    setCopied(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <SiteShell>
      <PageHero kicker={t("en.kicker")} title={t("en.title")} lede={t("en.lede")} />
      <Section id="useful-conversations" title={t("en.useTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`en.u${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`en.u${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="draft" title={t("en.formTitle")}>
        <p className="mb-6 max-w-2xl text-muted">{t("en.formIntro")}</p>
        <form onSubmit={onSubmit} className="grid max-w-2xl gap-4">
          <label className="grid gap-1 text-sm font-medium">
            {t("en.org")}
            <input name="org" required className="h-11 rounded-xl border border-line bg-card px-3 font-normal" autoComplete="organization" />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            {t("en.about")}
            <select name="interest" className="h-11 rounded-xl border border-line bg-card px-3 font-normal">
              {interests.map((id) => (
                <option key={id}>{t(id)}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            {t("en.note")}
            <textarea name="message" required rows={5} className="rounded-xl border border-line bg-card px-3 py-2 font-normal" />
          </label>
          <button type="submit" className="h-11 rounded-full bg-teal px-5 font-medium text-card">
            {t("en.submit")}
          </button>
        </form>
        {note ? (
          <div className="mt-6 max-w-2xl rounded-3xl border border-line bg-foam p-5">
            <pre className="whitespace-pre-wrap font-sans text-sm">{note}</pre>
            <button type="button" onClick={copy} className="mt-4 h-11 rounded-full border border-teal px-5 text-sm font-medium text-teal">
              {copied ? t("en.copied") : t("en.copy")}
            </button>
          </div>
        ) : null}
      </Section>
    </SiteShell>
  );
}
