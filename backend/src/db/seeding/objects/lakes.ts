import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";

export const lakes: (NewGeoObject & { categories: Category[] })[] = [
    { id: "ladosko-jezero", name: "Ladoško jezero", categories: ["lake", "europe"], geometry: point(31.5, 60.8) },
    { id: "onessko-jezero", name: "Onešsko jezero", categories: ["lake", "europe"], geometry: point(35.5, 61.7) },
    { id: "vanern", name: "Vänern", categories: ["lake", "europe"], geometry: point(13.3, 58.9) },
    { id: "balaton", name: "Balaton", categories: ["lake", "europe"], geometry: point(17.75, 46.85) },
    { id: "bodensko-jezero", name: "Bodensko jezero", categories: ["lake", "europe"], geometry: point(9.4, 47.6) },
    { id: "zenevsko-jezero", name: "Ženevsko jezero", categories: ["lake", "europe"], geometry: point(6.55, 46.45) },
    { id: "gardsko-jezero", name: "Gardsko jezero", categories: ["lake", "europe"], geometry: point(10.65, 45.6) },
    { id: "skadarsko-jezero", name: "Skadarsko jezero", categories: ["lake", "europe"], geometry: point(19.3, 42.2) },
    { id: "ohridsko-jezero", name: "Ohridsko jezero", categories: ["lake", "europe"], geometry: point(20.72, 41.05) },
    { id: "blejsko-jezero", name: "Blejsko jezero", categories: ["lake", "europe", "slovenia"], geometry: point(14.095, 46.363) },
    { id: "cerknisko-jezero", name: "Cerkniško jezero", categories: ["lake", "europe", "slovenia"], geometry: point(14.37, 45.75) },
];