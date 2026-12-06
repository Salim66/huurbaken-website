import { Link } from "@/i18n/navigation";

type LogoProps = {
  className?: string;
  variant?: "default" | "light";
};

export default function Logo({
  className = "",
  variant = "default",
}: LogoProps) {
  const light = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 no-underline ${
        light ? "text-white" : "text-forest"
      } ${className}`}
      aria-label="Huurbaken"
    >
      <svg width={36} height={36} viewBox="0 0 48 48" aria-hidden="true">
        <rect
          width="48"
          height="48"
          rx="10"
          fill={light ? "#C5A46D" : "#183D35"}
        />
        <path
          d="M24 10 L38 22 H34.5 V36 H26 V26 H22 V36 H13.5 V22 H10 Z"
          fill={light ? "#102C27" : "#F7F5EF"}
        />
        <path d="M24 10 L38 22 H10 Z" fill={light ? "#F7F5EF" : "#C5A46D"} />
      </svg>
      <span className="font-display text-[1rem] font-bold tracking-[0.06em] uppercase">
        Huurbaken
      </span>
    </Link>
  );
}
