import { and, eq, inArray, sql } from "drizzle-orm";
import { Router } from "express";
import { db } from "../db/index.js";
import { geoObjectCategories, geoObjects } from "../db/schema.js";
import { scoreAnswer } from "../scoring.js";

const hasCategory = (categoryIds: string[]) =>
  inArray(
    geoObjects.id,
    db
      .select({ id: geoObjectCategories.geoObjectId })
      .from(geoObjectCategories)
      .where(inArray(geoObjectCategories.categoryId, categoryIds)),
  );

export const challengesRouter = Router();

// ?type=city&regions=europe,asia (regions je neobvezen, brez njega je cel svet)
challengesRouter.get("/", async (req, res) => {
  const type = String(req.query.type ?? "");
  const regions = String(req.query.regions ?? "").split(",").filter(Boolean);
  if (!type) {
    res.status(400).json({ error: "Parameter type je obvezen" });
    return;
  }

  const objects = await db
    .select({ id: geoObjects.id, name: geoObjects.name })
    .from(geoObjects)
    .where(and(hasCategory([type]), regions.length ? hasCategory(regions) : undefined))
    .orderBy(sql`random()`)
    .limit(10);

  // Brez geometrije, da pravilni odgovor ni viden pred oddajo
  res.json(
    objects.map(({ id, name }, index) => ({
      id: index + 1,
      geoObjectId: id,
      prompt: `Poišči: ${name}`,
      hint: "",
      fact: "",
    })),
  );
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