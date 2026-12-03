import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";

export const basins: (NewGeoObject & { categories: Category[] })[] = [
    { id: "crnomorsko-povodje", name: "Črnomorsko povodje", categories: ["basin", "europe", "slovenia"], geometry: point(28.0, 47.0) },
    { id: "jadransko-povodje", name: "Jadransko povodje", categories: ["basin", "europe", "slovenia"], geometry: point(12.0, 45.5) },
    { id: "baltsko-povodje", name: "Baltsko povodje", categories: ["basin", "europe"], geometry: point(20.0, 53.0) },
    { id: "povodje-severnega-morja", name: "Povodje Severnega morja", categories: ["basin", "europe"], geometry: point(8.0, 51.5) },
    { id: "atlantsko-povodje", name: "Atlantsko povodje", categories: ["basin", "europe"], geometry: point(0.5, 46.0) },
    { id: "povodje-zahodnega-sredozemlja", name: "Povodje zahodnega Sredozemlja", categories: ["basin", "europe"], geometry: point(4.0, 44.5) },
    { id: "kaspijsko-povodje", name: "Kaspijsko povodje", categories: ["basin", "europe"], geometry: point(47.0, 52.0) },
    { id: "povodje-barentsovega-in-belega-morja", name: "Povodje Barentsovega in Belega morja", categories: ["basin", "europe"], geometry: point(45.0, 63.0) },
    { id: "evropsko-razvodje-med-crnim-in-jadranskim-morjem", name: "Evropsko razvodje med Črnim in Jadranskim morjem", categories: ["basin", "europe", "slovenia"], geometry: point(14.3, 45.9) },
];