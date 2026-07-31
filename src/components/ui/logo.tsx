import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  logoUrl?: string | null;
};

export function Logo({ className, logoUrl }: LogoProps) {
  if (logoUrl) {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <Image
          src={logoUrl}
          alt="Ladies 4 Jesus"
          width={112}
          height={112}
          sizes="56px"
          className="block h-14 w-14 shrink-0 object-contain"
          priority
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="font-display text-xl font-semibold leading-tight text-plum" style={{ fontFamily: "var(--font-heading)" }}>
        Ladies <span className="text-rose">4</span> Jesus
      </span>
    </span>
  );
}
