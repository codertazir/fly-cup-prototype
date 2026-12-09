import { Link } from "@tanstack/react-router";

import { otherLang, paths, type Lang, type PageKey } from "@/lib/i18n";
import { ui } from "@/lib/site-content";
import { PaperPlane } from "./PaperPlane";

export function SiteHeader({ lang, page }: { lang: Lang; page: PageKey }) {
  const p = paths[lang];
  const other = otherLang(lang);
  const linkClass =
    "rounded-full px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link to={p.home} className="flex shrink-0 items-center gap-2 text-primary">
          <PaperPlane className="h-6 w-7" />
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            {ui.brand[lang]}
          </span>
        </Link>
        <nav className="flex items-center gap-0.5 sm:gap-2">
          <Link to={p.menu} className={linkClass}>
            {ui.nav.menu[lang]}
          </Link>
          <Link to={p.locations} className={linkClass}>
            {ui.nav.locations[lang]}
          </Link>
          <Link
            to={paths[other][page]}
            lang={other}
            className="ms-1 rounded-full border border-primary/30 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {ui.switchLabel[lang]}
          </Link>
        </nav>
      </div>
    </header>
  );
}
