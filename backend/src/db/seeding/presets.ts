import type { NewPreset, NewPresetCategory } from "../schema.js";

export const seedPresets: NewPreset[] = [
  { id: "preset-1", name: "Glavna mesta", description: "Poišči glavna mesta Evrope", shownByDefault: true , icon: "🏛️" },
  { id: "preset-2", name: "Mesta", description: "Poišči glavna in druga mesta v Evropi", shownByDefault: true, icon: "🏙️" },
  { id: "preset-3", name: "Države", description: "Poišči države v Evropi", shownByDefault: true, icon: "🇪🇺" },
  { id: "preset-4", name: "Reke", description: "Poišči evropske reke", shownByDefault: true, icon: "🏞️" },
  { id: "preset-5", name: "Vode Slovenije", description: "Reke, jezera in morje v Sloveniji", icon: "💧", shownByDefault: false },
  { id: "spoznaj-evropo", name: "Spoznaj Evropo", description: "Glavna mesta, države, reke, jezera in več", icon: "🧭", shownByDefault: true },
  { id: "drzave-in-mesta", name: "Države in mesta", description: "Poišči države in mesta Evrope", icon: "🌍", shownByDefault: false, kinds: ["map", "name"], },

];

export const seedPresetCategories: NewPresetCategory[] = [
  { presetId: "preset-1", categoryId: "capital" },
  { presetId: "preset-1", categoryId: "europe" },
  { presetId: "preset-2", categoryId: "city" },
  { presetId: "preset-2", categoryId: "europe" },
  { presetId: "preset-3", categoryId: "country" },
  { presetId: "preset-3", categoryId: "europe" },
  { presetId: "preset-4", categoryId: "river" },
  { presetId: "preset-4", categoryId: "europe" },
  { presetId: "preset-5", categoryId: "river" },
  { presetId: "preset-5", categoryId: "lake" },
  { presetId: "preset-5", categoryId: "sea" },
  { presetId: "preset-5", categoryId: "slovenia" },
  ...["capital", "city", "country", "landform", "sea", "island", "lake", "river", "basin", "europe"].map(
    (categoryId) => ({ presetId: "spoznaj-evropo", categoryId }),
  ),
  { presetId: "drzave-in-mesta", categoryId: "country" },
  { presetId: "drzave-in-mesta", categoryId: "city" },
  { presetId: "drzave-in-mesta", categoryId: "europe" },
];