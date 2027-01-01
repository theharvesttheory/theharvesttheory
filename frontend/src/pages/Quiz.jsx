import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import { FadeUp, Page, EASE } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { QUIZ_STEPS, getRecommendations } from "@/data/quiz";
import Seo from "@/components/Seo";

const stepVariants = {
  enter: { opacity: 0, x: 60 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

function ProgressBar({ current, total }) {
  return (
    <div className="mx-auto flex w-full max-w-md items-center gap-2">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
          <motion.div
            className="absolute inset-y-0 left-0 bg-olive"
            initial={false}
            animate={{ width: i < current ? "100%" : i === current ? "50%" : "0%" }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </div>
      ))}
    </div>
  );
}

function StepView({ step, selectedId, onSelect }) {
  return (
    <motion.div
      key={step.id}
      variants={stepVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.4, ease: EASE }}
      className="mx-auto w-full max-w-2xl"
    >
      <h2 className="text-center font-display text-3xl font-light tracking-tight text-ink md:text-4xl">
        {step.question}
      </h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {step.options.map((opt) => {
          const active = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`group relative rounded-sm border px-6 py-7 text-left transition-all duration-300 ${
                active
                  ? "border-olive bg-olive/[0.06]"
                  : "border-ink/15 bg-transparent hover:border-olive/50"
              }`}
            >
              <span
                className={`block font-display text-lg font-light tracking-tight transition-colors duration-300 md:text-xl ${
                  active ? "text-olive" : "text-ink"
                }`}
              >
                {opt.label}
              </span>
              <span
                className={`absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ${
                  active ? "border-olive bg-olive" : "border-ink/25"
                }`}
              />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

function Results({ slugs, onRetake }) {
  const recommended = slugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="mx-auto max-w-4xl"
    >
      <div className="text-center">
        <p className="eyebrow">Your results</p>
        <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-5xl">
          We think you&rsquo;ll love{" "}
          <span className="font-accent italic">
            {recommended.length === 1 ? "this" : "these"}
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base font-light leading-relaxed text-ink/70">
          Based on your preferences, here&rsquo;s what we&rsquo;d suggest from
          our collection.
        </p>
      </div>

      <div
        className={`mt-14 grid gap-10 ${
          recommended.length === 1
            ? "mx-auto max-w-xs"
            : recommended.length === 2
              ? "md:grid-cols-2 max-w-2xl mx-auto"
              : "md:grid-cols-3"
        }`}
      >
        {recommended.map((p, i) => (
          <FadeUp key={p.slug} delay={i * 0.12}>
            <ProductCard product={p} index={i} />
          </FadeUp>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-center gap-6">
        <button onClick={onRetake} className="btn-ghost">
          <RotateCcw size={16} strokeWidth={1.5} />
          Retake quiz
        </button>
        <Link to="/products" className="btn-primary">
          View all products
          <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const totalSteps = QUIZ_STEPS.length;
  const currentStep = QUIZ_STEPS[step];
  const currentAnswer = currentStep ? answers[currentStep.id] : null;

  function handleSelect(optionId) {
    const updated = { ...answers, [currentStep.id]: optionId };
    setAnswers(updated);

    setTimeout(() => {
      if (step < totalSteps - 1) {
        setStep(step + 1);
      } else {
        setResults(
          getRecommendations({
            time: updated.time,
            mood: updated.mood,
            caffeine: updated.caffeine,
            format: updated.format,
          })
        );
      }
    }, 350);
  }

  function handleBack() {
    if (step > 0) setStep(step - 1);
  }

  function handleRetake() {
    setStep(0);
    setAnswers({});
    setResults(null);
  }

  return (
    <Page className="limewash">
      <Seo
        title="Find Your Kind of Goodness  - The Harvest Theory"
        description="Take a quick quiz to discover which products from The Harvest Theory suit your taste, your routine and your day."
        canonical="https://theharvesttheory.com/quiz"
      />

      <section className="min-h-[80svh] px-6 pt-32 pb-24 md:px-10 lg:px-16">
        {!results ? (
          <div className="mx-auto max-w-2xl">
            <FadeUp>
              <div className="mb-4 text-center">
                <p className="eyebrow">Product discovery</p>
                <h1 className="mt-3 font-display text-2xl font-light tracking-tight text-ink md:text-3xl">
                  Find your kind of{" "}
                  <span className="font-accent italic">goodness</span>
                </h1>
              </div>
            </FadeUp>

            <div className="mb-12 mt-8">
              <ProgressBar current={step} total={totalSteps} />
              <p className="mt-3 text-center text-[11px] uppercase tracking-[0.2em] text-ink/50">
                Step {step + 1} of {totalSteps}
              </p>
            </div>

            <AnimatePresence mode="wait">
              <StepView
                key={currentStep.id}
                step={currentStep}
                selectedId={currentAnswer}
                onSelect={handleSelect}
              />
            </AnimatePresence>

            {step > 0 && (
              <div className="mt-10 text-center">
                <button
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-ink/60 transition-colors duration-300 hover:text-olive"
                >
                  <ArrowLeft size={14} strokeWidth={1.5} />
                  Back
                </button>
              </div>
            )}
          </div>
        ) : (
          <Results slugs={results} onRetake={handleRetake} />
        )}
      </section>
    </Page>
  );
}
