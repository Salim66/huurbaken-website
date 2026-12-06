import { useTranslations } from "next-intl";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-forest-deep text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-1">
          <Logo variant="light" />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            {t("tagline")}
          </p>
          <LanguageSwitcher className="border-white/20 bg-white/5 text-white [&_button[aria-checked=true]]:bg-gold [&_button[aria-checked=true]]:text-forest-deep [&_button[aria-checked=false]]:text-white/75" />
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold uppercase">
            {t("nav")}
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/">{tNav("home")}</Link>
            </li>
            <li>
              <Link href="/how-it-works">{tNav("how")}</Link>
            </li>
            <li>
              <Link href="/about">{tNav("about")}</Link>
            </li>
            <li>
              <Link href="/faq">{tNav("faq")}</Link>
            </li>
            <li>
              <Link href="/contact">{tNav("contact")}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold uppercase">
            {t("legal")}
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/privacy">{tNav("privacy")}</Link>
            </li>
            <li>
              <Link href="/imprint">{tNav("imprint")}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gold uppercase">
            {t("contactLabel")}
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/contact" className="underline-offset-2 hover:underline">
                {t("contactCta")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>{t("disclaimer")}</p>
          <p>{t("rights", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
