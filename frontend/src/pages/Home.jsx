import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { FadeUp, Page, EASE } from "@/components/Reveal";
import RotatingWord from "@/components/RotatingWord";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import { HERO_WORDS } from "@/data/site";
import { collections } from "@/data/collections";
import { useIntro } from "@/context/app";
import Seo from "@/components/Seo";

const SHOP_BY = [
  {
    id: "botanical-infusions",
    label: "Botanical Infusions",
    description: "Caffeine-free herbal infusions, crafted for colour, ritual and flavour.",
    image: "/images/editorial/ritual-pour.jpg",
  },
  {
    id: "leaf-teas",
    label: "Leaf Teas",
    description: "Single-origin, minimally processed leaves  - pure and unhurried.",
    image: "/images/products/silver-serenity-indian-silver-needle-white-tea.jpg",
  },
  {
    id: "cacao",
    label: "Cacao Products",
    description: "Nibs, bites and preserves  - rooted in cacao, finished with intent.",
    image: "/images/products/honey-kissed-cacao-nibs.jpg",
  },
];

const RECIPE_PREVIEWS = [
  {
    slug: "blue-moon-evening-latte",
    title: "Blue Moon Evening Latte",
    description: "Blue pea infusion warmed with oat milk, honey and a pinch of cinnamon.",
    image: "/images/recipes/blue-moon-evening-latte-listing-card-1536x1152.png",
    time: "5 min",
  },
  {
    slug: "ruby-radiance-sunrise-cooler",
    title: "Ruby Radiance Sunrise Cooler",
    description: "Hibiscus berry green tea cold-brewed overnight, served with lemon and ice.",
    image: "/images/recipes/ruby-radiance-sunrise-cooler-listing-card-1536x1152.png",
    time: "8 hours (cold brew)",
  },
  {
    slug: "cacao-nib-smoothie-bowl",
    title: "Cacao Nib Smoothie Bowl",
    description: "A thick smoothie base topped with honey-kissed cacao nibs and fresh fruit.",
    image: "/images/recipes/cacao-nib-smoothie-bowl-listing-card-1536x1152.png",
    time: "10 min",
  },
];

function Hero() {
  const intro = useIntro();
  const d = (x) => (intro.done ? x : x + 1.5);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={ref}
      data-testid="home-hero"
      className="relative flex min-h-[90svh] items-start overflow-hidden"
    >
      <img
        src="/images/editorial/preloader-ingredients.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full -translate-y-[10%] scale-[1.3] object-cover opacity-[0.12] saturate-[0.6]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-cream/40 via-transparent to-cream" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pt-28 pb-16 md:px-10 lg:px-16 lg:pt-32">
        <div className="max-w-3xl">
          <FadeUp delay={d(0.05)} y={14}>
            <p className="eyebrow">A premium food &amp; wellness house</p>
          </FadeUp>
          <h1 className="mt-8 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98] tracking-[-0.02em] text-ink">
            <FadeUp delay={d(0.2)} y={0}>
              <RotatingWord words={HERO_WORDS} />
            </FadeUp>
            <span className="block overflow-hidden pb-[0.09em] -mb-[0.09em]">
              <motion.span
                className="block font-accent italic"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.15, ease: EASE, delay: d(0.4) }}
              >
                by intent.
              </motion.span>
            </span>
          </h1>
          <FadeUp delay={d(0.6)} y={20}>
            <p className="mt-10 max-w-lg text-base md:text-lg font-light leading-relaxed text-ink/80">
              The right ingredients. Grown the right way. Harvested at the right
              time. Brought together with purpose.
            </p>
          </FadeUp>
          <FadeUp delay={d(0.75)} y={20}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/products" className="btn-primary">
                Explore Products
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
              <Link
                to="/quiz"
                className="group inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-ink/75 transition-colors duration-300 hover:text-olive"
              >
                <Sparkles size={14} strokeWidth={1.5} />
                Find your match
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ProductsCarousel() {
  const scrollRef = useRef(null);
  return (
    <section data-testid="home-products" className="border-t border-linewarm py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeUp>
            <p className="eyebrow">Our products</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-4xl">
              The collection
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-olive"
            >
              View all
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </FadeUp>
        </div>
      </div>
      <FadeUp delay={0.15}>
        <div
          ref={scrollRef}
          className="mt-12 flex gap-6 overflow-x-auto px-6 pb-4 md:px-10 lg:px-16 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
        >
          {products.map((p, i) => (
            <div
              key={p.slug}
              className="w-[280px] flex-shrink-0 snap-start md:w-[300px]"
            >
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}

function ShopBy() {
  const catCounts = SHOP_BY.map((s) => ({
    ...s,
    count: products.filter((p) => p.category === s.id).length,
  }));

  return (
    <section data-testid="home-shop-by" className="bg-creamdeep/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <FadeUp>
          <p className="eyebrow">Shop by category</p>
          <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-5xl">
            Find your kind of <span className="font-accent italic">goodness</span>
          </h2>
        </FadeUp>
        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {catCounts.map((cat, i) => (
            <FadeUp key={cat.id} delay={i * 0.1}>
              <Link
                to={`/products?cat=${cat.id}`}
                className="group relative block aspect-[3/4] overflow-hidden"
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-olivedeep/80 via-olivedeep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    {cat.count} {cat.count === 1 ? "product" : "products"}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-light tracking-tight text-cream md:text-3xl">
                    {cat.label}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm font-light leading-relaxed text-cream/75">
                    {cat.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cream/90 transition-colors duration-300 group-hover:text-gold">
                    Explore
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuizTeaser() {
  return (
    <section data-testid="home-quiz" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <FadeUp>
            <div>
              <p className="eyebrow">Product discovery</p>
              <h2 className="mt-6 font-display text-4xl font-light leading-[1.06] tracking-tight text-ink md:text-5xl">
                Find your kind of{" "}
                <span className="font-accent italic">goodness.</span>
              </h2>
              <p className="mt-8 max-w-md text-base md:text-lg font-light leading-relaxed text-ink/80">
                Not sure where to start? Answer a few quick questions about your
                preferences and we&rsquo;ll point you to the products that suit
                your taste, your routine and your day.
              </p>
              <Link to="/quiz" className="btn-primary mt-10">
                Take the quiz
                <Sparkles size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <img
              src="/images/editorial/ingredients-macro.jpg"
              alt="Botanical ingredients  - leaves, petals and spices"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function Gifting() {
  return (
    <section data-testid="home-gifting" className="border-t border-linewarm bg-creamdeep/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeUp>
            <p className="eyebrow">Gifting</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-5xl">
              The art of <span className="font-accent italic">giving</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Link
              to="/collections"
              className="group inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-olive"
            >
              View all collections
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </FadeUp>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {collections.map((col, i) => (
            <FadeUp key={col.slug} delay={i * 0.12}>
              <Link
                to={`/collections/${col.slug}`}
                className="group relative block aspect-[16/10] overflow-hidden"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-olivedeep/70 via-olivedeep/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="font-display text-2xl font-light tracking-tight text-cream md:text-3xl">
                    {col.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm font-light leading-relaxed text-cream/80">
                    {col.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cream/90 transition-colors duration-300 group-hover:text-gold">
                    Explore collection
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section data-testid="home-testimonials" className="py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <FadeUp>
          <p className="eyebrow">What people say</p>
          <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-5xl">
            Stories from our <span className="font-accent italic">community</span>
          </h2>
        </FadeUp>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-3 lg:gap-8">
          <FadeUp delay={0.1}>
            <blockquote className="flex h-full flex-col justify-center border border-linewarm bg-creamdeep/40 p-8 md:p-10">
              <p className="font-accent text-lg italic leading-relaxed text-ink/85 md:text-xl">
                &ldquo;I&rsquo;ve never before had cacao nibs dipped in honey. The craft of the product is just outstanding.&rdquo;
              </p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.22em] text-olive">
                Richa Dixit
              </footer>
            </blockquote>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="aspect-[9/16] max-h-[480px] mx-auto w-full overflow-hidden rounded-sm bg-olivedeep/5">
              <video
                src="/videos/testimonial.mp4"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          </FadeUp>
          <FadeUp delay={0.3}>
            <blockquote className="flex h-full flex-col justify-center border border-linewarm bg-creamdeep/40 p-8 md:p-10">
              <p className="font-accent text-lg italic leading-relaxed text-ink/85 md:text-xl">
                &ldquo;A botanical infusion so good, you can drink your Hibiscus &amp; Berry infusion and eat the fruits too. Love the redness!&rdquo;
              </p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.22em] text-olive">
                Sonali Kokra
              </footer>
            </blockquote>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function OurTheory() {
  return (
    <section data-testid="home-theory" className="border-t border-linewarm py-28 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 md:px-10 lg:grid-cols-12 lg:px-16">
        <div className="lg:col-span-7">
          <FadeUp>
            <p className="eyebrow">Our theory</p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-8 font-display text-4xl font-light leading-[1.06] tracking-tight text-ink md:text-5xl lg:text-6xl">
              There is a theory behind{" "}
              <span className="font-accent italic">every harvest.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mt-10 max-w-xl text-base md:text-lg font-light leading-relaxed text-ink/80">
              Long before food reaches our tables, an extraordinary sequence has
              already taken place  - cultivation, climate, soil, maturity,
              harvest, handling, preparation and formulation. Timing matters.
            </p>
            <p className="mt-6 max-w-xl text-base md:text-lg font-light leading-relaxed text-ink/80">
              We start with ingredients that are remarkable individually and
              bring them together deliberately  - because when thoughtfully
              constructed,{" "}
              <span className="font-accent italic text-ink">
                the whole can be greater than the sum of its parts.
              </span>
            </p>
          </FadeUp>
          <FadeUp delay={0.22}>
            <Link
              to="/story"
              className="group mt-12 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-olive"
            >
              Read our theory
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </Link>
          </FadeUp>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:pt-24">
          <FadeUp delay={0.2}>
            <img
              src="/images/editorial/philosophy.jpg"
              alt="Botanical ingredients arranged on warm plaster"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">
              The parts, before the theory
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function RecipesTeaser() {
  return (
    <section data-testid="home-recipes" className="bg-creamdeep/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeUp>
            <p className="eyebrow">Recipes &amp; rituals</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-5xl">
              Ways to <span className="font-accent italic">enjoy</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Link
              to="/recipes"
              className="group inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-olive"
            >
              All recipes
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </FadeUp>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {RECIPE_PREVIEWS.map((r, i) => (
            <FadeUp key={r.slug} delay={i * 0.1}>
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
                <h3 className="mt-2 font-display text-xl font-light tracking-tight text-ink transition-colors duration-300 group-hover:text-olive md:text-2xl">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/70">
                  {r.description}
                </p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section
      data-testid="home-final-cta"
      className="relative overflow-hidden bg-olivedeep py-28 md:py-40"
    >
      <img
        src="/images/brand/mark-cream.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 h-[420px] -translate-y-1/2 opacity-[0.07]"
      />
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <FadeUp>
          <p className="eyebrow !text-gold">Explore the collection</p>
          <h2 className="mt-8 max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-tight text-cream md:text-6xl">
            Taste what the theory <span className="font-accent italic">makes.</span>
          </h2>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Link to="/products" className="btn-cream">
              Explore Products
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link
              to="/quiz"
              className="btn-cream-ghost"
            >
              Take the Quiz
              <Sparkles size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page className="limewash">
      <Seo
        title="The Harvest Theory  - Nourishment, by intent"
        description="A premium food and wellness house from India. Botanical teas, leaf teas, cacao products and curated gifting  - thoughtfully formulated."
        canonical="https://theharvesttheory.com/"
      />
      <Hero />
      <Marquee />
      <ProductsCarousel />
      <ShopBy />
      <QuizTeaser />
      <Gifting />
      <Testimonials />
      <OurTheory />
      <RecipesTeaser />
      <FinalCta />
    </Page>
  );
}
