import { useTranslations } from "next-intl";

import FaqAccordion from "@/components/FaqAccordion";
import { Link } from "@/i18n/navigation";

export function TrustSection() {
  const t = useTranslations("trust");
  const items = t.raw("items") as { title: string; body: string }[];

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-forest md:text-[2.35rem]">
          {t("title")}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          {t("subtitle")}
        </p>
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <article key={item.title} className="border-t border-line pt-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-deep">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-3 text-lg font-semibold text-forest">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as { title: string; body: string }[];

  return (
    <section className="section-pad">
      <div className="container-x">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-forest md:text-[2.35rem]">
          {t("title")}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          {t("subtitle")}
        </p>

        <ol className="relative mt-12 space-y-0 md:space-y-0">
          <div className="absolute top-3 bottom-3 left-[15px] hidden w-px bg-line md:block" />
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid gap-4 border-b border-line py-6 last:border-b-0 md:grid-cols-[48px_1fr] md:gap-8 md:py-7"
            >
              <div className="flex size-8 items-center justify-center rounded-full bg-forest text-xs font-bold text-white md:relative md:z-10">
                {index + 1}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body md:text-base">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href="/how-it-works"
          className="mt-8 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}

export function WhySection() {
  const t = useTranslations("why");
  const items = t.raw("items") as { title: string; body: string }[];

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-forest md:text-[2.35rem]">
          {t("title")}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          {t("subtitle")}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="flex gap-4">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-gold" />
              <div>
                <h3 className="font-display text-lg font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PropertiesSection() {
  const t = useTranslations("properties");
  const items = t.raw("items") as { title: string; body: string }[];

  return (
    <section className="section-pad">
      <div className="container-x">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-forest md:text-[2.35rem]">
          {t("title")}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          {t("subtitle")}
        </p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="bg-cream p-6 md:p-7">
              <h3 className="font-display text-lg font-semibold text-forest">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqPreviewSection() {
  const t = useTranslations("faqPreview");
  const tFaq = useTranslations("faq");
  const items = (tFaq.raw("items") as { q: string; a: string }[]).slice(0, 5);

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-forest md:text-[2.35rem]">
              {t("title")}
            </h2>
          </div>
          <Link
            href="/faq"
            className="text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            {t("viewAll")}
          </Link>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
