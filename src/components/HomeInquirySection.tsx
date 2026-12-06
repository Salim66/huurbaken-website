"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import InquiryForm from "@/components/InquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";

export default function HomeInquirySection() {
  const t = useTranslations("form");
  const bullets = t.raw("bullets") as string[];
  const regions = t.raw("regions") as string[];
  const [city, setCity] = useState("");

  return (
    <section id="assessment" className="section-pad bg-cream-soft/70">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-forest md:text-[2.35rem]">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              {t("subtitle")}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-forest">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              {t("fullPageLink")}
            </Link>

            <div className="mt-10">
              <h3 className="font-display text-lg font-semibold text-forest">
                {t("regionsTitle")}
              </h3>
              <p className="mt-1 text-sm text-body">{t("regionsHint")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => {
                      setCity(region);
                      document.getElementById("inquiry")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className="rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-forest transition duration-200 hover:border-forest hover:-translate-y-0.5 motion-reduce:transform-none"
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} variant="scale">
          <InquiryForm initialCity={city} />
        </Reveal>
      </div>
    </section>
  );
}
