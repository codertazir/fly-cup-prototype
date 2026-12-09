import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { paths, type Lang } from "@/lib/i18n";
import { branches, INSTAGRAM_HANDLE, INSTAGRAM_URL, ui } from "@/lib/site-content";
import { PaperPlane } from "./PaperPlane";

export function SiteFooter({ lang }: { lang: Lang }) {
  const p = paths[lang];
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <PaperPlane className="h-7 w-8" />
            <span className="font-display text-2xl font-semibold">{ui.brand[lang]}</span>
          </div>
          <p className="mt-3 font-display text-lg italic opacity-90">{ui.footerTagline[lang]}</p>
          <p className="mt-1 text-sm opacity-70">{ui.footerCity[lang]}</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <Instagram className="size-4" />
            <span dir="ltr">{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          <Link to={p.home} className="opacity-80 hover:opacity-100">
            {ui.nav.home[lang]}
          </Link>
          <Link to={p.menu} className="opacity-80 hover:opacity-100">
            {ui.nav.menu[lang]}
          </Link>
          <Link to={p.locations} className="opacity-80 hover:opacity-100">
            {ui.nav.locations[lang]}
          </Link>
        </nav>
        <div className="space-y-3 text-sm">
          {branches.map((b) => (
            <div key={b.id}>
              <p className="font-medium">{b.name[lang]}</p>
              <a href={`tel:${b.phone}`} dir="ltr" className="opacity-80 hover:opacity-100">
                {b.phoneDisplay}
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
