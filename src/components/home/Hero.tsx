"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import { easeOutSoft, fadeUp, revealTransition } from "@/lib/motion";

export default function Hero() {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();

  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUp;

  const trustItems = [t("trust1"), t("trust2"), t("trust3"), t("trust4")];

  return (
    <section className="hero-surface relative overflow-hidden">
      <div className="container-x grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-[4.75rem]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: reduce
                ? { duration: 0 }
                : { staggerChildren: 0.09, delayChildren: 0.05 },
            },
          }}
        >
          <motion.p className="eyebrow" variants={item} transition={revealTransition()}>
            {t("badge")}
          </motion.p>
          <motion.h1
            className="font-display mt-5 max-w-[16ch] text-[2.05rem] font-semibold tracking-tight text-forest sm:max-w-xl sm:text-4xl md:text-[2.65rem] md:leading-[1.12]"
            variants={item}
            transition={revealTransition()}
          >
            {t("title")}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-body md:mt-6 md:text-lg"
            variants={item}
            transition={revealTransition()}
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
            variants={item}
            transition={revealTransition()}
          >
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              {t("ctaPrimary")}
            </Link>
            <Link href="/how-it-works" className="btn-secondary w-full sm:w-auto">
              {t("ctaSecondary")}
            </Link>
          </motion.div>

          <motion.ul
            className="mt-8 grid gap-2.5 text-sm text-forest sm:mt-9 sm:grid-cols-2"
            variants={item}
            transition={revealTransition()}
          >
            {trustItems.map((trustItem) => (
              <li key={trustItem} className="inline-flex items-start gap-2.5">
                <Check className="mt-0.5 shrink-0 text-gold-deep" size={16} />
                <span>{trustItem}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.65, delay: 0.15, ease: easeOutSoft }
          }
        >
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[1rem] shadow-[var(--shadow-soft)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1400&q=80"
              alt="Modern multi-family residential apartment building with balconies"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent" />
          </div>
          <motion.div
            className="absolute right-3 bottom-3 max-w-[min(100%,14rem)] rounded-md border border-white/25 bg-forest-deep/90 px-3.5 py-2.5 text-white backdrop-blur-sm sm:right-5 sm:bottom-5"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.4, delay: 0.45, ease: easeOutSoft }
            }
          >
            <p className="text-[0.65rem] leading-snug tracking-[0.14em] text-gold uppercase">
              {t("badge")}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
