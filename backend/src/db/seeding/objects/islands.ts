import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";

export const islands: (NewGeoObject & { categories: Category[] })[] = [
    { id: "velika-britanija", name: "Velika Britanija", categories: ["island", "europe"], geometry: point(-2.0, 54.0) },
    { id: "irska-otok", name: "Irska", categories: ["island", "europe"], geometry: point(-8.0, 53.2) },
    { id: "sicilija", name: "Sicilija", categories: ["island", "europe"], geometry: point(14.1, 37.6) },
    { id: "sardinija", name: "Sardinija", categories: ["island", "europe"], geometry: point(9.05, 40.0) },
    { id: "korzika", name: "Korzika", categories: ["island", "europe"], geometry: point(9.1, 42.15) },
    { id: "kreta", name: "Kreta", categories: ["island", "europe"], geometry: point(24.9, 35.2) },
    { id: "evia", name: "Evia", categories: ["island", "europe"], geometry: point(23.85, 38.55) },
    { id: "mallorca", name: "Mallorca", categories: ["island", "europe"], geometry: point(3.0, 39.6) },
    { id: "rodos", name: "Rodos", categories: ["island", "europe"], geometry: point(28.0, 36.2) },
    { id: "krk", name: "Krk", categories: ["island", "europe"], geometry: point(14.6, 45.07) },
    { id: "cres", name: "Cres", categories: ["island", "europe"], geometry: point(14.4, 44.85) },
];