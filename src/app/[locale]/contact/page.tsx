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
  const tForm = await getTranslations("form");
  const bullets = tForm.raw("bullets") as string[];

  return (
    <section className="section-pad">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="font-display mt-3 text-4xl font-semibold text-forest md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{t("lead")}</p>

          <ul className="mt-6 space-y-2.5 text-sm text-forest">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <aside className="mt-8 border-t border-line pt-6">
            <h2 className="font-display text-lg font-semibold text-forest">
              {t("asideTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body">{t("asideBody")}</p>
            <p className="mt-3 text-sm font-medium text-forest">{t("hours")}</p>
            <p className="mt-4 text-sm leading-relaxed text-body">
              {tForm("privacyNote")}
            </p>
            <a
              href="#inquiry"
              className="mt-5 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              {tForm("submit")}
            </a>
          </aside>
        </div>

        <InquiryForm />
      </div>
    </section>
  );
}
