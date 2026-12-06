import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("faqTitle"), description: t("faqDescription") };
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];

  return (
    <>
      <section className="section-pad hero-surface">
        <div className="container-x max-w-3xl">
          <h1 className="font-display text-4xl font-semibold text-forest md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{t("subtitle")}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x max-w-3xl">
          <FaqAccordion items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
