import { Clock, MapPin, Navigation, Phone, Star } from "lucide-react";

import type { Lang } from "@/lib/i18n";
import { ui, type Branch } from "@/lib/site-content";

export function BranchCard({ branch, lang }: { branch: Branch; lang: Lang }) {
  return (
    <article className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          {branch.name[lang]}
        </h3>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
          <Star className="size-3.5 fill-current" />
          {branch.rating} <span className="font-normal opacity-70">{ui.onGoogle[lang]}</span>
        </span>
      </div>

      <p className="mt-4 flex gap-2 text-sm text-muted-foreground">
        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
        {branch.address[lang]}
      </p>

      <div className="mt-5 border-t border-border pt-5">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
          <Clock className="size-4" />
          {ui.hours[lang]}
        </p>
        <dl className="mt-3 space-y-1.5 text-sm">
          {branch.hours.map((h) => (
            <div key={h.days.en} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{h.days[lang]}</dt>
              <dd className="font-medium">{h.time[lang]}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 pt-1">
        <a
          href={branch.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Navigation className="size-4" />
          {ui.directions[lang]}
        </a>
        <a
          href={`tel:${branch.phone}`}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
        >
          <Phone className="size-4" />
          <span>{ui.call[lang]}</span>
          <span dir="ltr">{branch.phoneDisplay}</span>
        </a>
      </div>
    </article>
  );
}
