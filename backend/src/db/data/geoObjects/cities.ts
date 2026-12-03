import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";

export const cities: (NewGeoObject & { categories: Category[] })[] = [
    { id: "istanbul", name: "Istanbul", categories: ["city", "europe"], geometry: point(28.9784, 41.0082) },
    { id: "sankt-peterburg", name: "Sankt Peterburg", categories: ["city", "europe"], geometry: point(30.3351, 59.9343) },
    { id: "milano", name: "Milano", categories: ["city", "europe"], geometry: point(9.19, 45.4642) },
    { id: "barcelona", name: "Barcelona", categories: ["city", "europe"], geometry: point(2.1734, 41.3851) },
    { id: "munchen", name: "München", categories: ["city", "europe"], geometry: point(11.582, 48.1351) },
    { id: "hamburg", name: "Hamburg", categories: ["city", "europe"], geometry: point(9.9937, 53.5511) },
    { id: "frankfurt", name: "Frankfurt", categories: ["city", "europe"], geometry: point(8.6821, 50.1109) },
    { id: "koln", name: "Köln", categories: ["city", "europe"], geometry: point(6.9603, 50.9375) },
    { id: "marseille", name: "Marseille", categories: ["city", "europe"], geometry: point(5.3698, 43.2965) },
    { id: "lyon", name: "Lyon", categories: ["city", "europe"], geometry: point(4.8357, 45.764) },
    { id: "neapelj", name: "Neapelj", categories: ["city", "europe"], geometry: point(14.2681, 40.8518) },
    { id: "torino", name: "Torino", categories: ["city", "europe"], geometry: point(7.6869, 45.0703) },
    { id: "benetke", name: "Benetke", categories: ["city", "europe"], geometry: point(12.3155, 45.4408) },
    { id: "birmingham", name: "Birmingham", categories: ["city", "europe"], geometry: point(-1.8904, 52.4862) },
    { id: "edinburgh", name: "Edinburgh", categories: ["city", "europe"], geometry: point(-3.1883, 55.9533) },
    { id: "krakow", name: "Kraków", categories: ["city", "europe"], geometry: point(19.945, 50.0647) },
    { id: "rotterdam", name: "Rotterdam", categories: ["city", "europe"], geometry: point(4.4777, 51.9244) },
    { id: "antwerpen", name: "Antwerpen", categories: ["city", "europe"], geometry: point(4.4025, 51.2194) },
    { id: "zurich", name: "Zürich", categories: ["city", "europe"], geometry: point(8.5417, 47.3769) },
    { id: "zeneva", name: "Ženeva", categories: ["city", "europe"], geometry: point(6.1432, 46.2044) },
    { id: "goteborg", name: "Göteborg", categories: ["city", "europe"], geometry: point(11.9746, 57.7089) },
    { id: "solun", name: "Solun", categories: ["city", "europe"], geometry: point(22.9444, 40.6401) },
    { id: "porto", name: "Porto", categories: ["city", "europe"], geometry: point(-8.6291, 41.1579) },
    { id: "maribor", name: "Maribor", categories: ["city", "europe", "slovenia"], geometry: point(15.6459, 46.5547) },
    { id: "split", name: "Split", categories: ["city", "europe"], geometry: point(16.4402, 43.5081) },
];