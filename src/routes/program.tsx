import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/program")({ component: Program });

const SITE_ROWS = ["1", "2", "3", "4", "5", "6", "7"];

function Program() {
  const { t } = useCopy();
  return (
    <SiteShell>
      <PageHero kicker={t("pr.kicker")} title={t("pr.title")} lede={t("pr.lede")} />
      <Section id="five-years" title={t("pr.fiveTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`pr.g${n}t`)}</h3>
              <p className="mt-2 text-muted">{t(`pr.g${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="longer-arc" title={t("pr.arcTitle")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {["1", "2", "3"].map((n) => (
            <li key={n} className="rounded-3xl bg-foam p-6">
              <h3 className="font-display text-2xl text-teal">{t(`pr.y${n}t`)}</h3>
              <p className="mt-2 text-sm text-ink">{t(`pr.y${n}b`)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-muted">{t("pr.arcNote")}</p>
      </Section>
      <Section id="where-work-sits" title={t("pr.sitesTitle")}>
        <p className="mb-4 max-w-3xl text-muted">{t("pr.sitesIntro")}</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-foam">
              <tr>
                <th className="px-4 py-3 font-semibold text-teal-deep">{t("pr.thSite")}</th>
                <th className="px-4 py-3 font-semibold text-teal-deep">{t("pr.thShare")}</th>
                <th className="px-4 py-3 font-semibold text-teal-deep">{t("pr.thAct")}</th>
              </tr>
            </thead>
            <tbody>
              {SITE_ROWS.map((n) => (
                <tr key={n} className="border-t border-line align-top">
                  <td className="px-4 py-3 font-medium">{t(`pr.site${n}n`)}</td>
                  <td className="px-4 py-3 tabular-nums">{t(`pr.site${n}s`)}</td>
                  <td className="px-4 py-3 text-muted">{t(`pr.site${n}a`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="decisions" title={t("pr.decideTitle")}>
        <div className="grid gap-6 md:grid-cols-2">
          <p>{t("pr.decideA")}</p>
          <p>{t("pr.decideB")}</p>
        </div>
      </Section>
    </SiteShell>
  );
}
