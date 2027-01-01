import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp, MaskedLines, Page, EASE, Breadcrumb } from "@/components/Reveal";
import Interlude from "@/components/Interlude";
import { HERO_WORDS, FEATURED_SLUGS, PRODUCT_BREAKS } from "@/data/site";
import ProductCard from "@/components/ProductCard";
import { products as staticProducts, categories } from "@/data/products";
import { lifestyles } from "@/data/lifestyles";
import Seo from "@/components/Seo";
import { apiFetchProducts } from "@/api/products";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState(staticProducts);
  const mode = params.get("mode") === "lifestyle" ? "lifestyle" : "category";
  const activeCat = params.get("cat") || "all";
  const activeLife = params.get("life") || "all";

  useEffect(() => {
    apiFetchProducts()
      .then((data) => { if (data.length > 0) setProducts(data); })
      .catch(() => {});
  }, []);

  const update = (key, val) => {
    const next = new URLSearchParams(params);
    if (val === "all") next.delete(key);
    else next.set(key, val);
    setParams(next);
  };

  const setMode = (m) => {
    const next = new URLSearchParams();
    if (m === "lifestyle") next.set("mode", "lifestyle");
    setParams(next);
  };

  const list =
    mode === "category"
      ? activeCat === "all"
        ? products
        : products.filter((p) => p.category === activeCat)
      : activeLife === "all"
        ? products
        : products.filter((p) => (p.lifestyle || []).includes(activeLife));

  const filters =
    mode === "category"
      ? categories
      : [{ id: "all", label: "All" }, ...lifestyles.map((l) => ({ id: l.id, label: l.name }))];
  const active = mode === "category" ? activeCat : activeLife;
  const prefix = mode === "category" ? "filter-cat" : "filter-life";

  return (
    <Page className="limewash">
      <Seo
        title="Products  - The Harvest Theory"
        description="Explore our full pantry  - botanical beverages, specialty teas, ceremonial matcha, functional mushroom coffee and traditional nutritional foods. Grown well, formulated with intent."
        canonical="https://theharvesttheory.com/products"
      />
      <header className="relative overflow-hidden mx-auto max-w-[1500px] px-6 pt-32 pb-16 md:px-10 md:pt-40 lg:px-16">
        <img
          src="/images/editorial/preloader-ingredients.jpg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.2] saturate-[0.7]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-cream/40 via-transparent to-cream" />
        <div className="relative">
          <FadeUp y={12}>
            <Breadcrumb items={[{ to: "/", label: "Home" }, { label: "Products" }]} />
          </FadeUp>
          <FadeUp>
            <p className="eyebrow">Our products</p>
          </FadeUp>
          <MaskedLines
            as="h1"
            delay={0.15}
            lines={["A pantry of", { text: "carefully considered ingredients.", className: "font-accent italic" }]}
            className="mt-6 font-display text-[clamp(2rem,3.2vw,3.25rem)] font-light leading-[1.1] tracking-[-0.01em] text-ink"
          />
          <FadeUp delay={0.4}>
            <p className="mt-6 max-w-lg font-accent text-2xl italic leading-snug text-olive md:text-3xl">
              Turning Exotics to Staples.
            </p>
          </FadeUp>
        </div>
      </header>

      <div
        data-testid="products-filter-bar"
        className="sticky top-[89px] md:top-[97px] z-30 border-y border-linewarm bg-cream/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 overflow-x-auto px-6 py-4 md:px-10 lg:gap-3 lg:px-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="shrink-0 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-ink/55">
            Browse by
          </span>
          <button
            data-testid="products-mode-category"
            onClick={() => setMode("category")}
            className={`shrink-0 border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
              mode === "category"
                ? "border-olive bg-olive text-cream"
                : "border-ink/20 text-ink/70 hover:border-olive hover:text-olive"
            }`}
          >
            Category
          </button>
          <button
            data-testid="products-mode-lifestyle"
            onClick={() => setMode("lifestyle")}
            className={`shrink-0 border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
              mode === "lifestyle"
                ? "border-olive bg-olive text-cream"
                : "border-ink/20 text-ink/70 hover:border-olive hover:text-olive"
            }`}
          >
            Lifestyle
          </button>
          <span className="mx-3 h-5 w-px shrink-0 bg-ink/15" />
          {filters.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                data-testid={`${prefix}-${c.id}`}
                onClick={() => update(mode === "category" ? "cat" : "life", c.id)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 text-[12px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive ? "bg-olive text-cream" : "text-ink/70 hover:text-olive"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <section data-testid="products-grid" className="py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
            {list.map((p, i) => {
              const row = [];
              if (i > 0 && i % 6 === 0 && i < list.length) {
                const brk = PRODUCT_BREAKS[(i / 6 - 1) % PRODUCT_BREAKS.length];
                row.push(
                  <div key={`break-${i}`} className="sm:col-span-2 lg:col-span-3">
                    <Interlude
                      testid={`products-interlude-${i / 4}`}
                      word={brk.word}
                      phrase={brk.phrase}
                      caption={brk.caption}
                    />
                  </div>,
                );
              }
              row.push(
                <FadeUp key={p.slug} delay={(i % 3) * 0.06}>
                  <ProductCard product={p} index={i} />
                </FadeUp>,
              );
              return row;
            })}
          </div>
          {list.length === 0 && (
            <p className="py-24 text-center font-display text-2xl text-ink/65">
              Products arriving soon in this category.
            </p>
          )}
        </div>
      </section>
    </Page>
  );
}
