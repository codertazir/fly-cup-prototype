import { Link } from "@tanstack/react-router";
import { Bike, Instagram } from "lucide-react";

import { paths, type Lang } from "@/lib/i18n";
import {
  branches,
  DELIVERY_URL,
  homeSections,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ui,
} from "@/lib/site-content";
import { Logo } from "./Logo";

export function SiteFooter({ lang }: { lang: Lang }) {
  const p = paths[lang];
  const linkClass = "opacity-80 transition-opacity hover:opacity-100";
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_0.8fr_1.2fr_1fr]">
        <div>
          <Logo lang={lang} className="h-24" />
          <p className="mt-4 font-display text-lg italic opacity-90">{ui.footerTagline[lang]}</p>
          <p className="mt-1 text-sm opacity-70">{ui.footerCity[lang]}</p>
        </div>

        <nav className="flex flex-col gap-2 text-sm">
          <p className="mb-1 text-xs font-semibold tracking-wide uppercase opacity-60">
            {ui.footerExplore[lang]}
          </p>
          <Link to={p.home} className={linkClass}>
            {ui.home[lang]}
          </Link>
          {homeSections.map((s) => (
            <Link key={s.id} to={p.home} hash={s.id} className={linkClass}>
              {s.label[lang]}
            </Link>
          ))}
          <Link to={p.menu} className={linkClass}>
            {ui.viewFullMenu[lang]}
          </Link>
        </nav>

        <div className="space-y-4 text-sm">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-60">
            {ui.branchesTitle[lang]}
          </p>
          {branches.map((b) => (
            <div key={b.id}>
              <a href={b.mapsUrl} target="_blank" rel="noreferrer" className="font-medium underline-offset-4 hover:underline">
                {b.name[lang]}
              </a>
              {b.hours.map((h) => (
                <p key={h.days.en} className="opacity-70">
                  {h.days[lang]}: {h.time[lang]}
                </p>
              ))}
              <a href={`tel:${b.phone}`} dir="ltr" className={linkClass}>
                {b.phoneDisplay}
              </a>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-3 text-sm">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-60">
            {ui.footerOrder[lang]}
          </p>
          <a
            href={DELIVERY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 font-medium text-primary transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Bike className="size-4" />
            {ui.orderDelivery[lang]}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            <Instagram className="size-4" />
            <span dir="ltr">{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs opacity-60 sm:px-6">
          {ui.footerRights[lang]}
        </p>
      </div>
    </footer>
  );
}
