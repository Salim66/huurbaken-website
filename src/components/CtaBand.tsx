import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";

export default function CtaBand() {
  const t = useTranslations("ctaBand");

  return (
    <section className="section-pad">
      <Reveal variant="scale">
        <div className="container-x overflow-hidden rounded-xl bg-forest px-6 py-12 text-center text-white md:px-12 md:py-16">
          <h2 className="font-display mx-auto max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/70">
            {t("subtitle")}
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-8 bg-gold text-forest-deep hover:bg-gold-deep hover:text-white"
          >
            {t("cta")}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
