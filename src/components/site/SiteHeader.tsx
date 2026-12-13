import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { otherLang, paths, type Lang, type PageKey } from "@/lib/i18n";
import { homeSections, ui } from "@/lib/site-content";
import { Logo } from "./Logo";

export function SiteHeader({ lang, page }: { lang: Lang; page: PageKey }) {
  const p = paths[lang];
  const other = otherLang(lang);
  const [open, setOpen] = useState(false);
  const linkClass =
    "rounded-full px-3 py-1.5 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-6">
        <Link
          to={p.home}
          onClick={() => setOpen(false)}
          className="justify-self-start text-primary transition-transform duration-300 hover:scale-105"
        >
          <Logo lang={lang} className="h-11 align-middle" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {homeSections.map((s) => (
            <Link key={s.id} to={p.home} hash={s.id} className={linkClass}>
              {s.label[lang]}
            </Link>
          ))}
        </nav>
        <span className="md:hidden" />
        <div className="flex items-center gap-2 justify-self-end">
          <Link
            to={paths[other][page]}
            lang={other}
            className="rounded-full border border-primary/30 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {ui.switchLabel[lang]}
          </Link>
          <button
            type="button"
            aria-label={ui.openNav[lang]}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="animate-fade-up border-t border-border/70 px-4 py-3 md:hidden">
          <div className="flex flex-col items-center gap-1">
            {homeSections.map((s) => (
              <Link
                key={s.id}
                to={p.home}
                hash={s.id}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {s.label[lang]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
