import { useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeUp, Breadcrumb, Page } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { recipeBySlug, recipes } from "@/data/recipes";
import { productBySlug } from "@/data/products";
import Seo from "@/components/Seo";

const CATEGORY_LABEL = { brew: "Brew", cacao: "Cacao Recipe", ritual: "Ritual" };

export default function RecipeDetail() {
  const { slug } = useParams();
  const recipe = recipeBySlug(slug);

  const usedProducts = useMemo(
    () =>
      recipe
        ? recipe.productSlugs.map((s) => productBySlug(s)).filter(Boolean)
        : [],
    [recipe],
  );

  const related = useMemo(() => {
    if (!recipe) return [];
    return recipes
      .filter((r) => r.slug !== recipe.slug)
      .filter((r) => r.category === recipe.category || r.productSlugs.some((s) => recipe.productSlugs.includes(s)))
      .slice(0, 3);
  }, [recipe]);

  if (!recipe) return <Navigate to="/recipes" replace />;

  return (
    <Page className="limewash">
      <Seo
        title={`${recipe.title}  - Recipes & Rituals  - The Harvest Theory`}
        description={recipe.description}
        canonical={`https://theharvesttheory.com/recipes/${recipe.slug}`}
      />

      <section className="pt-32 md:pt-40">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
          <Breadcrumb
            items={[
              { to: "/", label: "Home" },
              { to: "/recipes", label: "Recipes" },
              { label: recipe.title },
            ]}
          />
        </div>

        <FadeUp>
          <div className="mx-auto mt-10 max-w-[1500px] overflow-hidden px-6 md:px-10 lg:px-16">
            <img
              src={recipe.detailImage || recipe.image}
              alt={recipe.title}
              className="aspect-[21/9] w-full rounded-sm object-cover"
            />
          </div>
        </FadeUp>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
          <FadeUp>
            <span className="inline-block rounded-sm bg-olive/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-olive">
              {CATEGORY_LABEL[recipe.category] || recipe.category}
            </span>
            <h1 className="mt-5 font-display text-4xl font-light leading-[1.06] tracking-tight text-ink md:text-6xl">
              {recipe.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg font-light leading-relaxed text-ink/80">
              {recipe.description}
            </p>
            <div className="mt-6 flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-ink/55">
              <span>{recipe.time}</span>
              <span className="text-ink/25">·</span>
              <span>{recipe.servings}</span>
            </div>
          </FadeUp>

          <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-4">
              <FadeUp>
                <h2 className="eyebrow">Ingredients</h2>
                <ul className="mt-6 space-y-3">
                  {recipe.ingredients.map((ing, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-base font-light leading-relaxed text-ink/85"
                    >
                      <span className="mt-2 block h-1 w-1 flex-shrink-0 rounded-full bg-olive/60" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </FadeUp>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <FadeUp delay={0.1}>
                <h2 className="eyebrow">Method</h2>
                <ol className="mt-6 space-y-8">
                  {recipe.steps.map((step, i) => (
                    <li key={i} className="flex gap-6">
                      <span className="flex-shrink-0 font-accent italic text-xl text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-base font-light leading-relaxed text-ink/85">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </FadeUp>

              {recipe.tips.length > 0 && (
                <FadeUp delay={0.15}>
                  <div className="mt-14 border-t border-linewarm pt-10">
                    <h3 className="eyebrow">Tips</h3>
                    <ul className="mt-4 space-y-3">
                      {recipe.tips.map((tip, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm font-light leading-relaxed text-ink/70"
                        >
                          <span className="mt-1.5 block h-1 w-1 flex-shrink-0 rounded-full bg-terracotta/60" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              )}
            </div>
          </div>
        </div>
      </section>

      {usedProducts.length > 0 && (
        <section className="border-t border-linewarm py-20 md:py-28">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
            <FadeUp>
              <p className="eyebrow">Products used</p>
              <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-4xl">
                What you&rsquo;ll need
              </h2>
            </FadeUp>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {usedProducts.map((p, i) => (
                <FadeUp key={p.slug} delay={i * 0.08}>
                  <ProductCard product={p} index={i} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-linewarm bg-creamdeep/60 py-20 md:py-28">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <FadeUp>
                <p className="eyebrow">More recipes</p>
                <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-4xl">
                  You might also enjoy
                </h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <Link
                  to="/recipes"
                  className="group inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-olive"
                >
                  All recipes
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  />
                </Link>
              </FadeUp>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {related.map((r, i) => (
                <FadeUp key={r.slug} delay={i * 0.08}>
                  <Link to={`/recipes/${r.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden rounded-sm">
                      <img
                        src={r.image}
                        alt={r.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-terracotta">
                      {r.time}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-light tracking-tight text-ink transition-colors duration-300 group-hover:text-olive">
                      {r.title}
                    </h3>
                  </Link>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}
    </Page>
  );
}
