import { point } from "../../../geometry.js";
import { NewGeoObject } from "../../schema.js";
import { Category } from "../categories.js";

export const seas: (NewGeoObject & { categories: Category[] })[] = [
    { id: "sredozemsko-morje", name: "Sredozemsko morje", categories: ["sea", "europe"], geometry: point(15.0, 36.0) },
    { id: "jadransko-morje", name: "Jadransko morje", categories: ["sea", "europe", "slovenia"], geometry: point(15.5, 43.0) },
    { id: "jonsko-morje", name: "Jonsko morje", categories: ["sea", "europe"], geometry: point(18.5, 38.0) },
    { id: "egejsko-morje", name: "Egejsko morje", categories: ["sea", "europe"], geometry: point(25.0, 38.5) },
    { id: "tirensko-morje", name: "Tirensko morje", categories: ["sea", "europe"], geometry: point(12.0, 40.0) },
    { id: "crno-morje", name: "Črno morje", categories: ["sea", "europe"], geometry: point(34.0, 43.0) },
    { id: "azovsko-morje", name: "Azovsko morje", categories: ["sea", "europe"], geometry: point(36.5, 46.0) },
    { id: "baltsko-morje", name: "Baltsko morje", categories: ["sea", "europe"], geometry: point(19.5, 57.5) },
    { id: "severno-morje", name: "Severno morje", categories: ["sea", "europe"], geometry: point(3.0, 56.0) },
    { id: "norvesko-morje", name: "Norveško morje", categories: ["sea", "europe"], geometry: point(2.0, 69.0) },
    { id: "barentsovo-morje", name: "Barentsovo morje", categories: ["sea", "europe"], geometry: point(40.0, 74.0) },
    { id: "irsko-morje", name: "Irsko morje", categories: ["sea", "europe"], geometry: point(-5.0, 53.5) },
    { id: "biskajski-zaliv", name: "Biskajski zaliv", categories: ["sea", "europe"], geometry: point(-4.5, 45.0) },
    { id: "atlantski-ocean", name: "Atlantski ocean", categories: ["sea", "europe"], geometry: point(-20.0, 48.0) },
    { id: "rokavski-preliv", name: "Rokavski preliv", categories: ["sea", "europe"], geometry: point(-1.0, 50.2) },
    { id: "gibraltarska-ozina", name: "Gibraltarska ožina", categories: ["sea", "europe"], geometry: point(-5.6, 35.97) },
    { id: "bosporska-ozina", name: "Bosporska ožina", categories: ["sea", "europe"], geometry: point(29.05, 41.12) },
];