"use client";

import { useLocale } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: "en" | "nl") {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-white p-1 text-xs font-semibold",
        className,
      )}
      role="radiogroup"
      aria-label="Language"
    >
      {(["en", "nl"] as const).map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={locale === code}
          onClick={() => switchTo(code)}
          className={cn(
            "rounded-sm px-2.5 py-1 uppercase tracking-wide transition",
            locale === code
              ? "bg-forest text-white"
              : "text-body hover:text-forest",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
