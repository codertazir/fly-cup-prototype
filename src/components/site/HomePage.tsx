import { Link } from "@tanstack/react-router";
import { ArrowRight, Bike, Instagram } from "lucide-react";

import chocolate from "@/assets/fly-cup-chocolate.asset.json";
import grinder from "@/assets/fly-cup-grinder.asset.json";
import sign from "@/assets/fly-cup-sign.asset.json";
import cup from "@/assets/fly-cup-signature-cup.asset.json";
import storefront from "@/assets/fly-cup-storefront.asset.json";
import { paths, type Lang } from "@/lib/i18n";
import { branches, DELIVERY_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, menu, ui } from "@/lib/site-content";
import { BranchCard } from "./BranchCard";
import { PaperPlane, Wave } from "./PaperPlane";

const galleryAlt = {
  grinder: { en: "Barista grinding coffee beans at Fly Cup", ar: "باريستا يطحن البن في فلاي كب" },
  chocolate: { en: "Melted chocolate for Fly Cup desserts", ar: "شوكولاتة ذائبة لحلى فلاي كب" },
  storefront: { en: "Fly Cup storefront", ar: "واجهة فلاي كب" },
  sign: { en: "Fly Cup sign reading Take it on the fly", ar: "لوحة فلاي كب" },
};

export function HomePage({ lang }: { lang: Lang }) {
  const p = paths[lang];
  const favourites = menu.flatMap((c) => c.items).filter((i) => i.favourite);
  const gallery = [
    { src: grinder.url, alt: galleryAlt.grinder[lang] },
    { src: chocolate.url, alt: galleryAlt.chocolate[lang] },
    { src: storefront.url, alt: galleryAlt.storefront[lang] },
    { src: sign.url, alt: galleryAlt.sign[lang] },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-16 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:pt-20 md:pb-24">
          <div>
            <p className="text-sm font-semibold tracking-wide text-clay uppercase">
              {ui.heroEyebrow[lang]}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] font-semibold text-primary sm:text-6xl lg:text-7xl">
              {ui.heroTitle[lang]}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {ui.heroText[lang]}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={p.locations}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
              >
                {ui.ctaBranches[lang]}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                to={p.menu}
                className="inline-flex items-center rounded-full border border-primary/30 px-6 py-3 font-medium text-primary transition-colors hover:bg-secondary"
              >
                {ui.ctaMenu[lang]}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div className="absolute -inset-x-6 -bottom-6 top-16 -z-10 rounded-t-full bg-secondary" />
            <svg
              viewBox="0 0 200 120"
              fill="none"
              aria-hidden="true"
              className="absolute -top-10 -left-10 hidden w-44 md:block text-primary/50 rtl:-right-10 rtl:left-auto rtl:-scale-x-100"
            >
              <path d="M4 110C40 40 110 100 120 60S150 20 190 14" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
            </svg>
            <PaperPlane className="absolute -top-14 left-28 z-10 hidden h-10 w-12 md:block text-primary rtl:right-28 rtl:left-auto rtl:-scale-x-100" />
            <img
              src={cup.url}
              alt={lang === "ar" ? "كوب فلاي كب يُملأ بالكريمة" : "A Fly Cup cup being topped with cream"}
              width={360}
              height={640}
              fetchPriority="high"
              className="aspect-[3/4] w-full rounded-t-full rounded-b-3xl object-cover shadow-lift"
            />
          </div>
        </div>
        <Wave className="h-5 w-full text-primary/30" />
      </section>

      {/* Facts */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {ui.facts.map((f) => (
            <div key={f.label.en}>
              <dd className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                {f.value[lang]}
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">{f.label[lang]}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Favourites */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                {ui.favouritesTitle[lang]}
              </h2>
              <p className="mt-2 text-muted-foreground">{ui.favouritesText[lang]}</p>
            </div>
            <Link
              to={p.menu}
              className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              {ui.fullMenu[lang]}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {favourites.map((item) => (
              <li key={item.name.en} className="rounded-3xl bg-card p-6 shadow-soft">
                <h3 className="font-display text-xl font-semibold text-primary">{item.name[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description[lang]}
                </p>
                {item.price !== undefined && (
                  <p className="mt-4 text-sm font-semibold text-clay">
                    {item.price} {ui.currency[lang]}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Car-side */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <img
          src={sign.url}
          alt={galleryAlt.sign[lang]}
          width={361}
          height={640}
          loading="lazy"
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl object-cover shadow-lift"
        />
        <div>
          <PaperPlane className="h-9 w-11 text-clay rtl:-scale-x-100" />
          <h2 className="mt-5 font-display text-3xl leading-tight font-semibold text-primary sm:text-4xl">
            {ui.carTitle[lang]}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
            {ui.carText[lang]}
          </p>
          <p className="mt-6 max-w-md text-muted-foreground">{ui.deliveryText[lang]}</p>
          <a
            href={DELIVERY_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 font-medium text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
          >
            <Bike className="size-4" />
            {ui.orderDelivery[lang]}
          </a>
        </div>
      </section>

      {/* Branches */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
            {ui.branchesTitle[lang]}
          </h2>
          <p className="mt-2 text-muted-foreground">{ui.branchesText[lang]}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {branches.map((b) => (
              <BranchCard key={b.id} branch={b} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
            {ui.galleryTitle[lang]}
          </h2>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            <Instagram className="size-4" />
            <span>{ui.follow[lang]}</span>
            <span dir="ltr">{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g) => (
            <a key={g.src} href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-2xl">
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
