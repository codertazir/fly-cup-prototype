import storefront from "@/assets/fly-cup-storefront.asset.json";
import type { Lang } from "@/lib/i18n";
import { branches, ui } from "@/lib/site-content";
import { BranchCard } from "./BranchCard";

export function LocationsPage({ lang }: { lang: Lang }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="font-display text-5xl font-semibold text-primary sm:text-6xl">
            {ui.locationsTitle[lang]}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{ui.locationsText[lang]}</p>
        </div>
        <img
          src={storefront.url}
          alt={lang === "ar" ? "واجهة فلاي كب" : "Fly Cup storefront"}
          width={512}
          height={640}
          fetchPriority="high"
          className="mx-auto aspect-[4/3] w-full max-w-md rounded-3xl object-cover shadow-lift"
        />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {branches.map((b) => (
          <BranchCard key={b.id} branch={b} lang={lang} />
        ))}
      </div>
    </main>
  );
}
