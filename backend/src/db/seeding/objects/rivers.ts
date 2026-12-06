import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";
import type { LineString } from "geojson";

// Ročno narisan, grob potek Save za preizkus točkovanja po črti, dokler ne uvozimo pravih oblik
const savaTestLine: LineString = {
  type: "LineString",
  coordinates: [
    [13.78, 46.49],
    [14.06, 46.43],
    [14.18, 46.34],
    [14.36, 46.24],
    [14.41, 46.14],
    [14.54, 46.09],
    [14.83, 46.06],
    [15.17, 46.08],
    [15.49, 45.96],
    [15.6, 45.9],
    [15.98, 45.79],
    [16.38, 45.48],
    [16.91, 45.27],
    [17.25, 45.15],
    [18.01, 45.14],
    [18.7, 45.04],
    [19.61, 44.97],
    [19.7, 44.77],
    [20.2, 44.67],
    [20.45, 44.82],
  ],
};

export const rivers: (NewGeoObject & { categories: Category[] })[] = [
    { id: "donava", name: "Donava", categories: ["river", "europe"], geometry: point(19.0, 46.0) },
    { id: "volga", name: "Volga", categories: ["river", "europe"], geometry: point(50.1, 53.2) },
    { id: "ren", name: "Ren", categories: ["river", "europe"], geometry: point(7.6, 50.4) },
    { id: "loara", name: "Loara", categories: ["river", "europe"], geometry: point(1.9, 47.9) },
    { id: "pad", name: "Pad", categories: ["river", "europe"], geometry: point(10.0, 45.05) },
    { id: "sava", name: "Sava", categories: ["river", "europe", "slovenia"], geometry: savaTestLine },
    { id: "drava", name: "Drava", categories: ["river", "europe", "slovenia"], geometry: point(17.0, 46.0) },
    { id: "mura", name: "Mura", categories: ["river", "europe", "slovenia"], geometry: point(16.2, 46.6) },
    { id: "soca", name: "Soča", categories: ["river", "europe", "slovenia"], geometry: point(13.65, 46.0) },
    { id: "ljubljanica", name: "Ljubljanica", categories: ["river", "europe", "slovenia"], geometry: point(14.5, 46.05) },
    { id: "dnjeper", name: "Dnjeper", categories: ["river", "europe"], geometry: point(31.0, 49.5) },
    { id: "don", name: "Don", categories: ["river", "europe"], geometry: point(40.0, 49.0) },
    { id: "dnester", name: "Dnester", categories: ["river", "europe"], geometry: point(27.5, 48.4) },
    { id: "odra", name: "Odra", categories: ["river", "europe"], geometry: point(14.6, 52.3) },
    { id: "visla", name: "Visla", categories: ["river", "europe"], geometry: point(21.0, 52.2) },
    { id: "laba", name: "Laba", categories: ["river", "europe"], geometry: point(11.6, 52.1) },
    { id: "rona", name: "Rona", categories: ["river", "europe"], geometry: point(4.8, 45.0) },
    { id: "sena", name: "Sena", categories: ["river", "europe"], geometry: point(2.35, 48.86) },
    { id: "ebro", name: "Ebro", categories: ["river", "europe"], geometry: point(-0.9, 41.65) },
    { id: "tajo", name: "Tajo", categories: ["river", "europe"], geometry: point(-4.0, 39.85) },
    { id: "temza", name: "Temza", categories: ["river", "europe"], geometry: point(-0.13, 51.5) },
];