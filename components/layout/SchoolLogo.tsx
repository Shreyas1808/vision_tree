import Image from "next/image";

interface SchoolLogoProps {
  logoPath: string | null;
  size?: "sm" | "md" | "lg";
  variant?: "on-dark" | "on-light";
}

const sizeClasses = {
  sm: "h-11 w-[64px]",
  md: "h-14 w-[82px]",
  lg: "h-20 w-[116px]",
};

export function SchoolLogo({
  logoPath,
  size = "md",
  variant = "on-dark",
}: SchoolLogoProps) {
  const boxClass = sizeClasses[size];

  if (logoPath) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-md bg-white shadow-xs ring-1 ring-academic-gold/50 ${boxClass}`}
      >
        <Image
          src={logoPath}
          alt="Vision Tree Residential School & College Official Logo"
          fill
          sizes="120px"
          className="object-contain"
          priority
        />
      </div>
    );
  }

  const borderClass =
    variant === "on-dark"
      ? "border-academic-gold/70 bg-forest-teal-dark/70 text-warm-ivory"
      : "border-academic-gold/60 bg-white text-forest-teal";

  return (
    <div
      aria-label="Official School Logo Slot"
      title="Official Logo Slot — Place logo file in public/images/logo/"
      className={`flex shrink-0 flex-col items-center justify-center rounded-md border border-dashed px-1.5 text-center ${borderClass} ${boxClass}`}
    >
      <span className="font-heading text-[10px] leading-tight font-semibold tracking-wide uppercase">
        Official
      </span>
      <span className="text-[9px] leading-tight opacity-85">Logo</span>
    </div>
  );
}
