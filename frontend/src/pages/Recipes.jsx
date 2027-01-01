import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeUp, Breadcrumb, Page, EASE } from "@/components/Reveal";
import { recipes, recipesByCategory } from "@/data/recipes";
import Seo from "@/components/Seo";

const TABS = [
  { id: "all", label: "All" },
  { id: "brew", label: "Brews & Infusions" },
  { id: "cacao", label: "Cacao Recipes" },
  { id: "ritual", label: "Rituals" },
];

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.slug}`} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-sm">
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta">
          {recipe.time}
        </span>
        <span className="text-ink/30">·</span>
        <span className="text-[10px] uppercase tracking-[0.22em] text-ink/50">
          {recipe.category === "ritual" ? "Ritual" : recipe.category === "brew" ? "Brew" : "Cacao"}
        </span>
      </div>
      <h3 className="mt-2 font-display text-xl font-light tracking-tight text-ink transition-colors duration-300 group-hover:text-olive md:text-2xl">
        {recipe.title}
      </h3>
      <p className="mt-2 text-sm font-light leading-relaxed text-ink/70">
        {recipe.description}
      </p>
    </Link>
  );
}

export default function Recipes() {
  const [tab, setTab] = useState("all");
  const filtered = recipesByCategory(tab);

  return (
    <Page className="limewash">
      <Seo
        title="Recipes & Rituals  - The Harvest Theory"
        description="Original recipes and rituals using The Harvest Theory's botanical teas, leaf teas and cacao products. Practical ways to enjoy every product."
        canonical="https://theharvesttheory.com/recipes"
      />

      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
          <Breadcrumb
            items={[
              { to: "/", label: "Home" },
              { label: "Recipes & Rituals" },
            ]}
          />

          <FadeUp>
            <h1 className="mt-10 font-display text-5xl font-light leading-[1.05] tracking-tight text-ink md:text-7xl">
              Recipes &amp;{" "}
              <span className="font-accent italic">Rituals</span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg font-light leading-relaxed text-ink/80">
              Practical ways to enjoy our products  - lattes, cold brews,
              smoothie bowls, cheese boards and slow rituals for the
              morning, evening or whenever the day asks you to pause.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-4">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative pb-2 text-[13px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    tab === t.id
                      ? "text-olive"
                      : "text-ink/60 hover:text-olive"
                  }`}
                >
                  {t.label}
                  {tab === t.id && (
                    <motion.span
                      layoutId="recipe-tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-px bg-olive"
                    />
                  )}
                </button>
              ))}
            </div>
          </FadeUp>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3 md:gap-8"
            >
              {filtered.map((r, i) => (
                <FadeUp key={r.slug} delay={i * 0.06}>
                  <RecipeCard recipe={r} />
                </FadeUp>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </Page>
  );
}
