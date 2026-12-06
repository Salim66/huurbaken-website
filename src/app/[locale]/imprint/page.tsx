import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("imprintTitle") };
}

export default async function ImprintPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("imprint");
  const sections = t.raw("sections") as { title: string; body: string }[];

  return (
    <section className="section-pad">
      <div className="container-x max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-forest">
          {t("title")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-body">{t("intro")}</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="font-display text-xl font-semibold text-forest">
                {section.title}
              </h2>
              <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-body">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
