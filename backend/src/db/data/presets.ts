import type { NewPreset, NewPresetCategory } from "../schema.js";

export const seedPresets: NewPreset[] = [
  { id: "preset-1", name: "Glavna mesta", description: "Poišči glavna mesta Evrope", shownByDefault: true , icon: "🏛️" },
  { id: "preset-2", name: "Mesta", description: "Poišči glavna in druga mesta v Evropi", shownByDefault: true, icon: "🏙️" },
  { id: "preset-3", name: "Države", description: "Poišči države v Evropi", shownByDefault: true, icon: "🇪🇺" },
  { id: "preset-4", name: "Reke", description: "Poišči evropske reke", shownByDefault: true, icon: "🏞️" },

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
];