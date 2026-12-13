import type { CSSProperties } from "react";

import logo from "@/assets/fly-cup-logo.png.asset.json";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/** The Fly Cup logo, drawn in the current text colour. Size it with a height class. */
export function Logo({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <span
      role="img"
      aria-label={ui.logoAlt[lang]}
      className={cn("logo-mask inline-block aspect-[629/447]", className)}
      style={{ "--logo": `url(${logo.url})` } as CSSProperties}
    />
  );
}
