import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import CtaBand from "@/components/CtaBand";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("howTitle"), description: t("howDescription") };
}

export default async function HowItWorksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("howPage");
  const tProcess = await getTranslations("process");
  const tNav = await getTranslations("nav");
  const steps = tProcess.raw("steps") as { title: string; body: string }[];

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
        <div className="container-x space-y-0">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="grid gap-4 border-b border-line py-8 last:border-b-0 md:grid-cols-[auto_1fr] md:gap-8"
            >
              <div className="flex size-11 items-center justify-center rounded-full bg-forest font-display text-base font-bold text-white">
                {index + 1}
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest">
                  {step.title}
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-body">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
          <Link href="/contact" className="btn-primary mt-8 inline-flex">
            {tNav("cta")}
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
