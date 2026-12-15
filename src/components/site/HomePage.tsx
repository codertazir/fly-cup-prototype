import { Link } from "@tanstack/react-router";
import { ArrowRight, Bike, Instagram, Sparkles } from "lucide-react";

import chocolate from "@/assets/fly-cup-chocolate.asset.json";
import grinder from "@/assets/fly-cup-grinder.asset.json";
import sign from "@/assets/fly-cup-sign.asset.json";
import cup from "@/assets/fly-cup-signature-cup.asset.json";
import storefront from "@/assets/fly-cup-storefront.asset.json";
import { paths, type Lang } from "@/lib/i18n";
import {
  branches,
  DELIVERY_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  menu,
  SPOTLIGHT_ITEM_ID,
  ui,
} from "@/lib/site-content";
import { BranchCard } from "./BranchCard";
import { MenuItemCard, Price } from "./MenuItemCard";
import { PaperPlane } from "./PaperPlane";
import { Reveal } from "./Reveal";

export function HomePage({ lang }: { lang: Lang }) {
  const p = paths[lang];
  const allItems = menu.flatMap((c) => c.items);
  const favourites = allItems.filter((i) => i.favourite);
  const spotlight = allItems.find((i) => i.id === SPOTLIGHT_ITEM_ID);
  const gallery = [
    { src: grinder.url, alt: ui.galleryAlt.grinder[lang] },
    { src: chocolate.url, alt: ui.galleryAlt.chocolate[lang] },
    { src: storefront.url, alt: ui.galleryAlt.storefront[lang] },
    { src: sign.url, alt: ui.signAlt[lang] },
  ];

  return (
    <main>
      {/* Hero: fills the screen under the top bar */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:py-10">
          <div className="text-center md:text-start">
            <p className="animate-fade-up text-sm font-semibold tracking-wide text-clay uppercase">
              {ui.heroEyebrow[lang]}
            </p>
            <h1 className="mt-4 animate-fade-up font-display text-5xl leading-[1.05] font-semibold text-primary [animation-delay:120ms] sm:text-6xl lg:text-7xl">
              {ui.heroTitle[lang]}
            </h1>
            <p className="mx-auto mt-4 max-w-xl animate-fade-up text-base leading-relaxed sm:text-lg md:mx-0 md:mt-6 text-muted-foreground [animation-delay:240ms]">
              {ui.heroText[lang]}
            </p>
            <div className="mt-7 flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:360ms] md:mt-8 md:justify-start">
              <Link
                to={p.home}
                hash="branches"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
              >
                {ui.ctaBranches[lang]}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                to={p.menu}
                className="inline-flex items-center rounded-full border border-primary/30 px-6 py-3 font-medium text-primary transition-colors hover:bg-secondary"
              >
                {ui.ctaMenu[lang]}
              </Link>
            </div>
          </div>

          <div className="relative order-first mx-auto w-full max-w-[min(11rem,21svh)] animate-fade-up md:order-none md:max-w-[19rem] md:[animation-delay:300ms]">
            <div className="absolute -inset-x-4 top-10 -bottom-4 -z-10 md:-inset-x-6 md:top-16 md:-bottom-6 rounded-t-full bg-secondary" />
            <svg
              viewBox="0 0 200 120"
              fill="none"
              aria-hidden="true"
              className="absolute -top-10 -left-10 hidden w-44 md:block text-primary/50 rtl:-right-10 rtl:left-auto rtl:-scale-x-100"
            >
              <path d="M4 110C40 40 110 100 120 60S150 20 190 14" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
            </svg>
            <div className="absolute -top-7 left-24 z-10 animate-float md:-top-14 md:left-28 rtl:right-24 rtl:left-auto md:rtl:right-28">
              <PaperPlane className="h-8 w-10 text-primary md:h-10 md:w-12 rtl:-scale-x-100" />
            </div>
            <img
              src={cup.url}
              alt={ui.heroImageAlt[lang]}
              width={360}
              height={480}
              fetchPriority="high"
              className="aspect-[3/4] max-h-[58svh] w-full rounded-t-[9.5rem] rounded-b-3xl object-cover shadow-lift"
            />
          </div>
        </div>

        <Link
          to={p.home}
          hash="spotlight"
          className="mx-auto mb-6 flex animate-fade-up flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-primary/70 uppercase transition-colors [animation-delay:700ms] hover:text-primary rtl:tracking-normal"
        >
          {ui.scroll[lang]}
          <span className="relative block h-10 w-px overflow-hidden bg-primary/20">
            <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-line bg-primary" />
          </span>
        </Link>
      </section>

      {/* Spotlight */}
      {spotlight && (
        <section id="spotlight" className="scroll-mt-20 px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="mx-auto max-w-6xl">
            <div className="grid overflow-hidden rounded-[2rem] bg-primary text-primary-foreground shadow-lift md:grid-cols-2">
              <div className="group overflow-hidden">
                <img
                  src={spotlight.image}
                  alt={spotlight.name[lang]}
                  width={640}
                  height={640}
                  loading="lazy"
                  className="aspect-[4/3] size-full object-cover transition-transform duration-700 group-hover:scale-105 md:aspect-auto md:max-h-[26rem]"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase opacity-80">
                  <Sparkles className="size-4" />
                  {ui.spotlightEyebrow[lang]}
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-4xl">
                  {spotlight.name[lang]}
                </h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed opacity-85">
                  {spotlight.description[lang]}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Price value={spotlight.price} className="font-display text-3xl font-semibold" />
                  <Link
                    to={p.menu}
                    hash={spotlight.id}
                    className="group inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 font-medium text-primary transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {ui.spotlightCta[lang]}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Facts */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <dl className="grid divide-y divide-border md:grid-cols-4 md:gap-x-6 md:divide-y-0">
          {ui.facts.map((f, i) => (
            <Reveal
              key={f.label.en}
              delay={i * 80}
              className="flex items-baseline justify-between gap-4 py-4 md:block md:py-0"
            >
              <dd className="shrink-0 font-display text-2xl font-semibold text-primary md:text-4xl">
                {f.value[lang]}
              </dd>
              <dt className="text-end text-sm text-muted-foreground md:mt-1 md:text-start">{f.label[lang]}</dt>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Menu preview: a few cards fading into a strong blur */}
      <section id="menu" className="scroll-mt-16 overflow-hidden bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
              {ui.favouritesTitle[lang]}
            </h2>
            <p className="mt-2 text-muted-foreground">{ui.favouritesText[lang]}</p>
          </Reveal>
          <Reveal className="relative mt-10">
            <ul className="grid max-h-[36rem] gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:max-h-[27rem] md:grid-cols-2">
              {favourites.map((item) => (
                <li key={item.id}>
                  <MenuItemCard item={item} lang={lang} />
                </li>
              ))}
            </ul>
            <div className="blur-fade pointer-events-none absolute -inset-x-12 -bottom-12 h-[calc(72%+3rem)]" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
              <Link
                to={p.menu}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-lift transition-transform duration-300 hover:-translate-y-0.5"
              >
                {ui.viewFullMenu[lang]}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Instagram */}
      <section id="instagram" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 md:py-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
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
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 80}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-2xl bg-secondary">
                <img
                  src={g.src}
                  alt={g.alt}
                  width={400}
                  height={500}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Order: car-side pickup and delivery */}
      <section id="order" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
          <Reveal className="order-last md:order-first">
            <img
              src={sign.url}
              alt={ui.signAlt[lang]}
              width={361}
              height={451}
              loading="lazy"
              className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl object-cover shadow-lift"
            />
          </Reveal>
          <Reveal delay={120}>
            <PaperPlane className="h-9 w-11 animate-float text-clay rtl:-scale-x-100" />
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
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 font-medium text-primary-foreground shadow-soft transition-[opacity,translate] duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              <Bike className="size-4" />
              {ui.orderDelivery[lang]}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Branches */}
      <section id="branches" className="scroll-mt-16 bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
              {ui.branchesTitle[lang]}
            </h2>
            <p className="mt-2 text-muted-foreground">{ui.branchesText[lang]}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {branches.map((b, i) => (
              <Reveal key={b.id} delay={i * 100}>
                <BranchCard branch={b} lang={lang} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
