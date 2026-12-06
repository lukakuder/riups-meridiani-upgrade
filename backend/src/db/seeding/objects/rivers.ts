import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";
import type { LineString } from "geojson";
import { circle, line } from "../../../geometry.js"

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
// TODO: poteki rek so zelo približni (nekaj točk ob glavnih mestih); zamenjati s pravimi geometrijami
export const rivers: (NewGeoObject & { categories: Category[] })[] = [
    { id: "donava", name: "Donava", categories: ["river", "europe"], geometry: line([8.5, 47.95], [12.1, 49.0], [16.4, 48.2], [19.05, 47.5], [19.85, 45.25], [20.45, 44.82], [22.5, 44.6], [25.95, 43.85], [28.05, 45.45], [29.6, 45.2]) },
    { id: "volga", name: "Volga", categories: ["river", "europe"], geometry: line([32.5, 57.25], [35.9, 56.85], [39.9, 57.6], [44.0, 56.3], [49.1, 55.8], [50.1, 53.2], [46.0, 51.5], [44.5, 48.7], [48.0, 46.35], [49.0, 45.8]) },
    { id: "ren", name: "Ren", categories: ["river", "europe"], geometry: line([9.5, 47.5], [7.6, 47.6], [7.8, 48.6], [8.3, 50.0], [7.6, 50.35], [6.95, 50.94], [6.75, 51.45], [5.9, 51.85], [4.0, 52.0]) },
    { id: "loara", name: "Loara", categories: ["river", "europe"], geometry: line([4.2, 44.85], [3.15, 47.0], [1.9, 47.9], [0.7, 47.4], [-0.55, 47.45], [-1.55, 47.2], [-2.2, 47.28]) },
    { id: "pad", name: "Pad", categories: ["river", "europe"], geometry: line([7.1, 44.7], [7.7, 45.05], [8.65, 45.0], [9.7, 45.05], [10.0, 45.12], [11.6, 44.9], [12.5, 44.95]) },
    { id: "sava", name: "Sava", categories: ["river", "europe", "slovenia"], geometry: savaTestLine },
    { id: "drava", name: "Drava", categories: ["river", "europe", "slovenia"], geometry: line([12.2, 46.75], [15.02, 46.59], [15.65, 46.55], [15.87, 46.42], [16.4, 46.3], [18.7, 45.55], [19.0, 45.55]) },
    { id: "mura", name: "Mura", categories: ["river", "europe", "slovenia"], geometry: line([13.6, 47.1], [15.4, 47.07], [16.0, 46.68], [16.5, 46.5], [16.9, 46.3]) },
    { id: "soca", name: "Soča", categories: ["river", "europe", "slovenia"], geometry: line([13.75, 46.38], [13.55, 46.34], [13.58, 46.25], [13.73, 46.18], [13.65, 45.96], [13.55, 45.75]) },
    { id: "ljubljanica", name: "Ljubljanica", categories: ["river", "europe", "slovenia"], geometry: line([14.3, 45.96], [14.45, 46.0], [14.52, 46.05], [14.6, 46.1]) },
    { id: "dnjeper", name: "Dnjeper", categories: ["river", "europe"], geometry: line([32.9, 55.9], [32.05, 54.8], [30.35, 53.9], [30.5, 50.4], [33.4, 49.07], [35.05, 48.45], [35.15, 47.85], [33.4, 46.75], [32.6, 46.65]) },
    { id: "don", name: "Don", categories: ["river", "europe"], geometry: line([38.3, 54.0], [39.2, 51.65], [40.1, 50.45], [42.7, 49.6], [43.5, 48.7], [41.5, 47.6], [39.7, 47.2]) },
    { id: "dnester", name: "Dnester", categories: ["river", "europe"], geometry: line([23.0, 49.2], [25.7, 48.65], [27.8, 48.45], [28.2, 48.15], [29.6, 46.85], [30.3, 46.2]) },
    { id: "odra", name: "Odra", categories: ["river", "europe"], geometry: line([17.6, 49.65], [17.0, 51.1], [14.55, 52.35], [14.55, 53.4], [14.3, 53.9]) },
    { id: "visla", name: "Visla", categories: ["river", "europe"], geometry: line([19.0, 49.6], [19.95, 50.05], [21.75, 50.68], [21.0, 52.2], [19.7, 52.55], [18.6, 53.0], [18.95, 54.35]) },
    { id: "laba", name: "Laba", categories: ["river", "europe"], geometry: line([15.55, 50.75], [15.85, 50.2], [14.5, 50.35], [13.7, 51.05], [11.65, 52.12], [9.95, 53.55], [8.7, 53.9]) },
    { id: "rona", name: "Rona", categories: ["river", "europe"], geometry: line([8.4, 46.6], [6.9, 46.4], [6.15, 46.2], [4.85, 45.75], [4.9, 44.95], [4.8, 43.95], [4.6, 43.7], [4.8, 43.35]) },
    { id: "sena", name: "Sena", categories: ["river", "europe"], geometry: line([4.7, 47.5], [4.08, 48.3], [2.35, 48.86], [1.1, 49.4], [0.1, 49.45]) },
    { id: "ebro", name: "Ebro", categories: ["river", "europe"], geometry: line([-4.2, 43.0], [-2.45, 42.45], [-0.9, 41.65], [0.3, 41.35], [0.5, 40.8], [0.85, 40.7]) },
    { id: "tajo", name: "Tajo", categories: ["river", "europe"], geometry: line([-1.7, 40.35], [-3.6, 40.03], [-4.0, 39.85], [-4.83, 39.96], [-6.4, 39.65], [-7.0, 39.65], [-9.15, 38.7]) },
    { id: "temza", name: "Temza", categories: ["river", "europe"], geometry: line([-2.0, 51.7], [-1.25, 51.75], [-0.97, 51.45], [-0.13, 51.5], [0.8, 51.5]) },
];