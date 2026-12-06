import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import InquiryForm from "@/components/InquiryForm";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("contactTitle"), description: t("contactDescription") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contactPage");

  return (
    <section className="section-pad">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="font-display mt-3 text-4xl font-semibold text-forest md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{t("lead")}</p>

          <aside className="mt-8 border-t border-line pt-6">
            <h2 className="font-display text-lg font-semibold text-forest">
              {t("asideTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body">{t("asideBody")}</p>
            <p className="mt-3 text-sm font-medium text-forest">{t("hours")}</p>
          </aside>
        </div>

        <InquiryForm />
      </div>
    </section>
  );
}
