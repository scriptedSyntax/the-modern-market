import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import { useShop } from "@/lib/shop-context";
import { img } from "@/lib/stores";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/shop/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop apparel, tech, hardware, beauty & home" },
      { name: "description", content: "Curated products with fast delivery, secure card and M-Pesa checkout." },
      { property: "og:title", content: "Shop apparel, tech, hardware, beauty & home" },
      { property: "og:description", content: "Curated products with fast delivery, secure card and M-Pesa checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { store, category, setCategory, search, setSearch } = useShop();
  const cats = ["All", ...store.categories.map((c) => c.name)];
  const products = useMemo(() => {
    const q = search.trim().toLowerCase();
    return store.products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.blurb}`.toLowerCase().includes(q)),
    );
  }, [store, category, search]);

  const scrollToCatalog = () => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div key={store.id} className="animate-in fade-in duration-500">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-card">
          <img
            src={img(store.hero.image, 1800)}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-foreground/75 via-foreground/35 to-transparent" />
          <div className="relative flex min-h-[460px] max-w-xl flex-col justify-end gap-5 p-8 text-primary-foreground sm:min-h-[560px] sm:p-14">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-80">{store.hero.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{store.hero.title}</h1>
            <p className="text-base opacity-85 sm:text-lg">{store.hero.subtitle}</p>
            <button
              onClick={scrollToCatalog}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition hover:gap-3"
            >
              {store.hero.cta} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Shop by category</h2>
        </div>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))] sm:overflow-visible sm:px-0">
          {store.categories.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                setCategory(c.name);
                scrollToCatalog();
              }}
              className="group relative aspect-[3/4] w-40 shrink-0 snap-start overflow-hidden rounded-2xl bg-card sm:w-auto"
            >
              <img src={img(c.image, 600)} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/60 to-transparent" />
              <span className="absolute bottom-4 left-4 flex items-center gap-1 text-sm font-semibold text-primary-foreground">
                {c.name} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl scroll-mt-32 px-4 pt-20 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Curated for you</h2>
            <p className="mt-1 text-sm text-muted-foreground">{products.length} products</p>
          </div>
          <label className="relative sm:hidden">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search catalog" className="h-10 w-full rounded-full border border-border pl-9 pr-4 text-sm outline-hidden" />
          </label>
          <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Categories">
            <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-muted-foreground" />
            {cats.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm transition",
                  category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="rounded-3xl bg-card py-20 text-center">
            <p className="font-medium">No products match “{search}”</p>
            <button onClick={() => { setSearch(""); setCategory("All"); }} className="mt-2 text-sm text-muted-foreground underline underline-offset-4">Clear filters</button>
          </div>
        )}
      </section>
    </div>
  );
}
