interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  const titleColor = theme === "dark" ? "text-white" : "text-forest-teal";
  const subtitleColor = theme === "dark" ? "text-warm-ivory/85" : "text-ink-muted";
  const eyebrowColor = theme === "dark" ? "text-academic-gold-light" : "text-leaf-green-dark";

  return (
    <div className={`flex max-w-3xl flex-col ${alignClass}`}>
      {eyebrow && (
        <span
          className={`mb-2 text-xs font-bold tracking-[0.18em] uppercase ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.15rem] ${titleColor}`}
      >
        {title}
      </h2>
      <div className="mt-3 h-0.5 w-14 bg-academic-gold" />
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
