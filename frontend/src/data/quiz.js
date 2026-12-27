export const QUIZ_STEPS = [
  {
    id: "time",
    question: "What time of day is this for?",
    options: [
      { id: "morning", label: "Morning" },
      { id: "afternoon", label: "Afternoon" },
      { id: "evening", label: "Evening" },
      { id: "anytime", label: "Anytime" },
    ],
  },
  {
    id: "mood",
    question: "What are you in the mood for?",
    options: [
      { id: "calming", label: "Something calming" },
      { id: "refreshing", label: "Something refreshing" },
      { id: "indulgent", label: "Something indulgent" },
      { id: "energizing", label: "Something energizing" },
    ],
  },
  {
    id: "caffeine",
    question: "Any dietary preferences?",
    options: [
      { id: "caffeine-free", label: "Caffeine-free" },
      { id: "low-caffeine", label: "Low caffeine is fine" },
      { id: "no-preference", label: "No preference" },
    ],
  },
  {
    id: "format",
    question: "What format appeals to you?",
    options: [
      { id: "warm-cup", label: "A warm cup or brew" },
      { id: "snack", label: "A snack or bite" },
      { id: "spread", label: "A spread or topping" },
    ],
  },
];

const PRODUCT_TRAITS = [
  {
    slug: "blue-moon-blue-pea-spiced-tea",
    time: ["evening", "anytime"],
    mood: ["calming"],
    caffeine: ["caffeine-free", "no-preference"],
    format: ["warm-cup"],
  },
  {
    slug: "ruby-radiance-hibiscus-berry-green-tea",
    time: ["morning", "anytime"],
    mood: ["refreshing", "energizing"],
    caffeine: ["low-caffeine", "no-preference"],
    format: ["warm-cup"],
  },
  {
    slug: "silver-serenity-indian-silver-needle-white-tea",
    time: ["afternoon", "evening", "anytime"],
    mood: ["calming"],
    caffeine: ["low-caffeine", "no-preference"],
    format: ["warm-cup"],
  },
  {
    slug: "berry-berry-hibiscus",
    time: ["morning", "afternoon", "anytime"],
    mood: ["refreshing"],
    caffeine: ["caffeine-free", "no-preference"],
    format: ["warm-cup"],
  },
  {
    slug: "honey-kissed-cacao-nibs",
    time: ["afternoon", "anytime"],
    mood: ["indulgent"],
    caffeine: ["caffeine-free", "no-preference"],
    format: ["snack"],
  },
  {
    slug: "cacao-ragi-bites",
    time: ["morning", "afternoon", "anytime"],
    mood: ["energizing"],
    caffeine: ["caffeine-free", "no-preference"],
    format: ["snack"],
  },
  {
    slug: "ruby-cacao-preserve",
    time: ["morning", "afternoon", "anytime"],
    mood: ["indulgent"],
    caffeine: ["caffeine-free", "no-preference"],
    format: ["spread"],
  },
];

export function getRecommendations(answers) {
  const scored = PRODUCT_TRAITS.map((p) => {
    let score = 0;
    if (answers.time && p.time.includes(answers.time)) score += 2;
    if (answers.mood && p.mood.includes(answers.mood)) score += 3;
    if (answers.caffeine && p.caffeine.includes(answers.caffeine)) score += 1;
    if (answers.format && p.format.includes(answers.format)) score += 2;
    return { slug: p.slug, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const top = scored.filter((s) => s.score > 0).slice(0, 3);
  if (top.length === 0) return scored.slice(0, 2).map((s) => s.slug);
  return top.map((s) => s.slug);
}
