import type { Lang } from "@/lib/i18n";
import { CURRENCY_SIGN, ui, type MenuItem } from "@/lib/site-content";

export function Price({ value, className }: { value: number; className?: string }) {
  return (
    <span dir="ltr" className={className}>
      {CURRENCY_SIGN} {value}
    </span>
  );
}

export function MenuItemCard({ item, lang }: { item: MenuItem; lang: Lang }) {
  return (
    <article
      id={item.id}
      className="grid h-full scroll-mt-36 grid-cols-[auto_minmax(0,1fr)_auto] gap-4 rounded-2xl border border-border bg-card p-3 shadow-soft transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-4"
    >
      <img
        src={item.image}
        alt=""
        width={112}
        height={112}
        loading="lazy"
        className="size-24 shrink-0 rounded-xl bg-secondary object-cover sm:size-28"
      />
      <div className="min-w-0 py-1">
        <h3 className="font-display text-lg leading-snug font-semibold text-primary">
          {item.name[lang]}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {item.description[lang]}
        </p>
        {item.calories !== undefined && (
          <p className="mt-2 text-xs font-medium text-clay">
            {item.calories} {ui.calories[lang]}
          </p>
        )}
      </div>
      <Price
        value={item.price}
        className="shrink-0 self-center text-lg font-semibold whitespace-nowrap text-primary"
      />
    </article>
  );
}
