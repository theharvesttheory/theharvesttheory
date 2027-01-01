// Lifestyle groups  - alternate way to browse the catalogue.
// Membership mapping lives on each product (its `lifestyle` array), so a product
// can belong to multiple groups. Add a group here and tag products to extend.
export const lifestyles = [
  {
    id: "slimming",
    name: "Slimming",
    description: "Products that support a healthy metabolism and weight management.",
  },
  {
    id: "sleep",
    name: "Sleep",
    description: "Calming rituals and soothing ingredients for winding down and restful sleep.",
  },
];

export const lifestyleLabel = (id) =>
  (lifestyles.find((l) => l.id === id) || {}).name || id;
