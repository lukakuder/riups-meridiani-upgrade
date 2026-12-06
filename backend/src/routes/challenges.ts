import { eq } from "drizzle-orm";
import { Router } from "express";
import { buildChallenge } from "./challenges/index.js";
import type { Filter } from "./challenges/types.js";
import { db } from "../db/index.js";
import { categories, geoObjects, presetCategories, presets, QUESTION_KINDS, type QuestionKind } from "../db/schema.js";
import { scoreAnswer } from "../scoring.js";
import { guessCountries } from "../db/schema.js";
import { isAcceptedCountryName } from "../countryGuess.js";

const QUESTIONS_PER_CHALLENGE = 10;
const MAX_ANSWER_LENGTH = 100;

const parseList = (value: unknown) =>
  String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

// Neznane vrste se preskočijo; brez veljavne vrste so vprašanja na zemljevidu
const parseKinds = (value: unknown): QuestionKind[] => {
  const kinds = parseList(value).filter((kind): kind is QuestionKind =>
    (QUESTION_KINDS as readonly string[]).includes(kind),
  );
  return kinds.length > 0 ? kinds : ["map"];
};

const readQueryFilter = (query: Record<string, unknown>): Filter => ({
  types: parseList(query.types ?? query.type),
  regions: parseList(query.regions),
  kinds: parseKinds(query.kinds),
  limit: QUESTIONS_PER_CHALLENGE,
});

const loadPresetFilter = async (presetId: string): Promise<Filter | null> => {
  const [preset] = await db.select({ kinds: presets.kinds }).from(presets).where(eq(presets.id, presetId));
  if (!preset) return null;

  const links = await db
    .select({ id: categories.id, kind: categories.kind })
    .from(presetCategories)
    .innerJoin(categories, eq(presetCategories.categoryId, categories.id))
    .where(eq(presetCategories.presetId, presetId));

  return {
    types: links.filter((c) => c.kind === "type").map((c) => c.id),
    regions: links.filter((c) => c.kind === "region").map((c) => c.id),
    kinds: preset.kinds,
    limit: QUESTIONS_PER_CHALLENGE,
  };
};

export const challengesRouter = Router();

// ?preset=preset-1  ALI  ?types=capital,city&regions=europe&kinds=map
challengesRouter.get("/", async (req, res) => {
  const presetId = typeof req.query.preset === "string" ? req.query.preset : "";
  const filter = presetId ? await loadPresetFilter(presetId) : readQueryFilter(req.query);
  if (!filter) {
    res.status(404).json({ error: `Prednastavitev ${presetId} ne obstaja` });
    return;
  }
  if (filter.types.length === 0) {
    res.status(400).json({ error: "Izziv mora imeti vsaj en tip" });
    return;
  }

  res.json(await buildChallenge(filter));
});

challengesRouter.post("/check", async (req, res) => {
  const { geoObjectId, answer } = req.body ?? {};
  if (typeof geoObjectId !== "string" || typeof answer?.lng !== "number" || typeof answer?.lat !== "number") {
    res.status(400).json({ error: "Telo zahteve mora vsebovati geoObjectId in answer z lng in lat" });
    return;
  }

  const [object] = await db
    .select({ name: geoObjects.name, geometry: geoObjects.geometry })
    .from(geoObjects)
    .where(eq(geoObjects.id, geoObjectId));
  if (!object) {
    res.status(404).json({ error: `Objekt ${geoObjectId} ne obstaja` });
    return;
  }

  const score = scoreAnswer(answer, object.geometry);
  res.json({ correctAnswer: score.nearestPoint, geometry: object.geometry, locationName: object.name, ...score });
});

const findCountry = async (countryId: number) => {
  const [country] = await db
    .select({ name: guessCountries.name, aliases: guessCountries.aliases })
    .from(guessCountries)
    .where(eq(guessCountries.id, countryId));
  return country;
};

challengesRouter.post("/check-name", async (req, res) => {
  const { countryId, answer } = (req.body ?? {}) as Record<string, unknown>;
  if (!Number.isInteger(countryId) || typeof answer !== "string" || !answer.trim() || answer.length > MAX_ANSWER_LENGTH) {
    res.status(400).json({ error: "Telo zahteve mora vsebovati countryId in neprazen answer" });
    return;
  }

  const country = await findCountry(countryId as number);
  if (!country) {
    res.status(404).json({ error: `Država ${countryId} ne obstaja` });
    return;
  }

  const isCorrect = isAcceptedCountryName(answer, [country.name, ...country.aliases]);
  // Pravilnega imena ne razkrije, sicer bi ga igralec dobil z vsakim napačnim odgovorom
  res.json({ isCorrect, correctAnswer: isCorrect ? country.name : null });
});

challengesRouter.post("/skip-name", async (req, res) => {
  const { countryId } = (req.body ?? {}) as Record<string, unknown>;
  if (!Number.isInteger(countryId)) {
    res.status(400).json({ error: "Telo zahteve mora vsebovati countryId" });
    return;
  }

  const country = await findCountry(countryId as number);
  if (!country) {
    res.status(404).json({ error: `Država ${countryId} ne obstaja` });
    return;
  }

  res.json({ isCorrect: false, correctAnswer: country.name });
});