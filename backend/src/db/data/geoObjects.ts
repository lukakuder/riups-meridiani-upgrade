import { type NewGeoObject } from "../schema.js";
import type { Category } from "./categories.js";
import { countries } from "./geoObjects/countries.js";
import { capitals } from "./geoObjects/capitals.js";
import { cities } from "./geoObjects/cities.js";
import { landforms } from "./geoObjects/landforms.js";
import { seas } from "./geoObjects/seas.js";
import { basins } from "./geoObjects/basins.js";
import { islands } from "./geoObjects/islands.js";
import { lakes } from "./geoObjects/lakes.js";
import { rivers } from "./geoObjects/rivers.js";

// Države imajo obris iz world-countries.geo.json.
export const seedGeoObjects: (NewGeoObject & { categories: Category[] })[] = [
  ...countries,
  ...capitals,
  ...cities,
  ...landforms,
  ...seas,
  ...islands,
  ...lakes,
  ...rivers,
  ...basins
];