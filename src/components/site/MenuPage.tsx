import type { Lang } from "@/lib/i18n";
import { DELIVERY_URL, menu, ui } from "@/lib/site-content";
import { Wave } from "./PaperPlane";

export function MenuPage({ lang }: { lang: Lang }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="font-display text-5xl font-semibold text-primary sm:text-6xl">
        {ui.menuTitle[lang]}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">{ui.menuText[lang]}</p>
      <Wave className="mt-8 h-4 w-full text-primary/30" />

      <div className="mt-10 space-y-14">
        {menu.map((cat) => (
          <section key={cat.id}>
            <h2 className="font-display text-3xl font-semibold text-clay">{cat.title[lang]}</h2>
            <ul className="mt-6 divide-y divide-border">
              {cat.items.map((item) => (
                <li
                  key={item.name.en}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-primary">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description[lang]}
                    </p>
                  </div>
                  {item.price !== undefined && (
                    <p className="shrink-0 font-semibold whitespace-nowrap text-primary">
                      {item.price} <span className="text-xs font-normal">{ui.currency[lang]}</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-12 rounded-2xl bg-secondary/70 p-5 text-sm text-secondary-foreground">
        {ui.menuNote[lang]}
      </p>
      <a
        href={DELIVERY_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center rounded-full bg-clay px-6 py-3 font-medium text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
      >
        {ui.orderDelivery[lang]}
      </a>
    </main>
  );
}
