import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";
import { circle, line } from "../../../geometry.js"

// TODO: oblike so približni krogi; zamenjati s pravimi mejami povodij
export const basins: (NewGeoObject & { categories: Category[] })[] = [
    { id: "crnomorsko-povodje", name: "Črnomorsko povodje", categories: ["basin", "europe", "slovenia"], geometry: circle(28.0, 47.0, 600) },
    { id: "jadransko-povodje", name: "Jadransko povodje", categories: ["basin", "europe", "slovenia"], geometry: circle(12.0, 45.5, 250) },
    { id: "baltsko-povodje", name: "Baltsko povodje", categories: ["basin", "europe"], geometry: circle(20.0, 53.0, 600) },
    { id: "povodje-severnega-morja", name: "Povodje Severnega morja", categories: ["basin", "europe"], geometry: circle(8.0, 51.5, 400) },
    { id: "atlantsko-povodje", name: "Atlantsko povodje", categories: ["basin", "europe"], geometry: circle(0.5, 46.0, 450) },
    { id: "povodje-zahodnega-sredozemlja", name: "Povodje zahodnega Sredozemlja", categories: ["basin", "europe"], geometry: circle(4.0, 44.5, 350) },
    { id: "kaspijsko-povodje", name: "Kaspijsko povodje", categories: ["basin", "europe"], geometry: circle(47.0, 52.0, 600) },
    { id: "povodje-barentsovega-in-belega-morja", name: "Povodje Barentsovega in Belega morja", categories: ["basin", "europe"], geometry: circle(45.0, 63.0, 600) },
    // Razvodje je črta, ne območje; potek je zelo približen
    { id: "evropsko-razvodje-med-crnim-in-jadranskim-morjem", name: "Evropsko razvodje med Črnim in Jadranskim morjem", categories: ["basin", "europe", "slovenia"], geometry: line([14.0, 46.0], [14.3, 45.9], [14.6, 45.65]) },
];