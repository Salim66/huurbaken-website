import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import CtaBand from "@/components/CtaBand";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("aboutTitle"), description: t("aboutDescription") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("aboutPage");
  const values = t.raw("values") as { title: string; body: string }[];

  return (
    <>
      <section className="section-pad hero-surface">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="font-display mt-3 text-4xl font-semibold text-forest md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{t("lead")}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest">
              {t("missionTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              {t("missionBody")}
            </p>
          </div>
          <div className="space-y-5">
            {values.map((value) => (
              <article
                key={value.title}
                className="border-t border-line pt-5"
              >
                <h3 className="font-display text-xl font-semibold text-forest">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {value.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
