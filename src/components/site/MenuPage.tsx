import { Link } from "@tanstack/react-router";
import { Bike, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { paths, type Lang } from "@/lib/i18n";
import { DELIVERY_URL, menu, ui } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { MenuItemCard } from "./MenuItemCard";
import { Reveal } from "./Reveal";

export function MenuPage({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<string>(menu[0]?.id ?? "");

  // Highlight the tab of the category currently under the sticky bar.
  useEffect(() => {
    const onScroll = () => {
      let current = menu[0]?.id ?? "";
      for (const cat of menu) {
        const el = document.getElementById(cat.id);
        if (el && el.getBoundingClientRect().top <= 160) current = cat.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the current category's tab in view when the tabs overflow sideways.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.children[menu.findIndex((c) => c.id === active)];
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return;
    const b = bar.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    bar.scrollBy({ left: t.left + t.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
  }, [active]);

  return (
    <main>
      <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6 px-4 pt-14 sm:px-6 md:pt-20">
        <div>
          <h1 className="animate-fade-up font-display text-5xl font-semibold text-primary sm:text-6xl">
            {ui.menuTitle[lang]}
          </h1>
          <p className="mt-4 max-w-xl animate-fade-up text-lg text-muted-foreground [animation-delay:120ms]">
            {ui.menuText[lang]}
          </p>
          <p className="mt-3 flex max-w-xl animate-fade-up items-start gap-2 text-sm text-muted-foreground [animation-delay:200ms]">
            <Info className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
            <span>{ui.menuNote[lang]}</span>
          </p>
        </div>
        <a
          href={DELIVERY_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft transition-[background-color,translate] duration-300 [animation-delay:240ms] hover:-translate-y-0.5 hover:bg-primary/90"
        >
          <Bike className="size-4" />
          {ui.orderDelivery[lang]}
        </a>
      </div>

      <nav
        aria-label={ui.menuCategories[lang]}
        className="sticky top-16 z-30 mt-8 border-y border-border/70 bg-background/90 backdrop-blur-md"
      >
        <div
          ref={tabsRef}
          className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {menu.map((cat) => (
            <Link
              key={cat.id}
              to={paths[lang].menu}
              hash={cat.id}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300",
                active === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-secondary-foreground hover:bg-secondary",
              )}
            >
              {cat.title[lang]}
            </Link>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6">
        {menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-36">
            <h2 className="font-display text-3xl font-semibold text-clay">{cat.title[lang]}</h2>
            <ul className="mt-6 grid gap-4 lg:grid-cols-2">
              {cat.items.map((item, i) => (
                <li key={item.id}>
                  <Reveal delay={(i % 2) * 80} className="h-full">
                    <MenuItemCard item={item} lang={lang} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
