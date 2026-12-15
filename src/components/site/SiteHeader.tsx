import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { otherLang, paths, type Lang, type PageKey } from "@/lib/i18n";
import { homeSections, ui } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function SiteHeader({ lang, page }: { lang: Lang; page: PageKey }) {
  const p = paths[lang];
  const other = otherLang(lang);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // On the home page, mark the section currently under the top bar.
  useEffect(() => {
    if (page !== "home") return;
    const onScroll = () => {
      let found: string | null = null;
      for (const s of homeSections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) found = s.id;
      }
      const last = homeSections[homeSections.length - 1];
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && window.scrollY > 0 && last) found = last.id;
      setCurrent(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [page]);

  // Close the phone menu on Escape or a tap outside the top bar.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const bar = "absolute inset-x-0 h-0.5 rounded-full bg-current transition-[translate,rotate,opacity] duration-300";

  const linkClass = (id: string) =>
    cn(
      "rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300",
      page === "home" && current === id
        ? "bg-primary text-primary-foreground"
        : "text-foreground/75 hover:bg-secondary hover:text-foreground",
    );

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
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
            <Link key={s.id} to={p.home} hash={s.id} className={linkClass(s.id)}>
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
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={cn(bar, "top-0", open && "translate-y-1.5 rotate-45")} />
              <span className={cn(bar, "top-1.5", open && "opacity-0")} />
              <span className={cn(bar, "top-3", open && "-translate-y-1.5 -rotate-45")} />
            </span>
          </button>
        </div>
      </div>
      <nav
        inert={!open}
        className={cn(
          "absolute end-4 top-full mt-2 w-44 origin-top-right rounded-2xl border border-border/70 bg-background p-2 shadow-lift transition-[opacity,translate,scale,visibility] duration-300 md:hidden rtl:origin-top-left",
          open ? "visible opacity-100" : "invisible -translate-y-2 scale-95 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1">
          {homeSections.map((s) => (
            <Link
              key={s.id}
              to={p.home}
              hash={s.id}
              onClick={() => setOpen(false)}
              className={cn(linkClass(s.id), "px-4 py-2 text-start")}
            >
              {s.label[lang]}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
