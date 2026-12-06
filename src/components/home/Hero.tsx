import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="hero-surface relative overflow-hidden">
      <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-[4.75rem]">
        <div>
          <p className="eyebrow">{t("badge")}</p>
          <h1 className="font-display mt-4 max-w-xl text-[2.15rem] font-semibold text-forest sm:text-4xl md:text-[2.75rem]">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-body md:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              {t("ctaPrimary")}
            </Link>
            <Link href="/how-it-works" className="btn-secondary">
              {t("ctaSecondary")}
            </Link>
          </div>

          <ul className="mt-8 grid gap-2.5 text-sm text-forest sm:grid-cols-1">
            {[t("trust1"), t("trust2"), t("trust3")].map((item) => (
              <li key={item} className="inline-flex items-start gap-2.5">
                <Check className="mt-0.5 shrink-0 text-gold-deep" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem] shadow-[var(--shadow-soft)] md:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
              alt="Contemporary residential architecture"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent" />
          </div>
          <div className="absolute right-3 bottom-3 rounded-md border border-white/25 bg-forest-deep/90 px-3.5 py-2.5 text-white backdrop-blur-sm sm:right-5 sm:bottom-5">
            <p className="text-[0.65rem] tracking-[0.16em] text-gold uppercase">
              {t("badge")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
