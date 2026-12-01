// Vrsta (type) pove, kaj objekt je, regija (region) pa, kje leži. Objekt ima lahko več kategorij.
export const seedCategories = [
  { id: "capital", kind: "type", name: "Glavna mesta" },
  { id: "city", kind: "type", name: "Mesta" },
  { id: "country", kind: "type", name: "Države" },
  { id: "landform", kind: "type", name: "Reliefne oblike" },
  { id: "sea", kind: "type", name: "Morja" },
  { id: "island", kind: "type", name: "Otoki" },
  { id: "lake", kind: "type", name: "Jezera" },
  { id: "river", kind: "type", name: "Reke" },
  { id: "basin", kind: "type", name: "Povodja" },
  { id: "europe", kind: "region", name: "Evropa" },
  { id: "slovenia", kind: "region", name: "Slovenija" },
] as const;

export type CategoryId = (typeof seedCategories)[number]["id"];
