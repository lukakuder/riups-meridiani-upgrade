import { notInArray, sql } from "drizzle-orm";
import { db, pool } from "./index.js";
import {
  categories,
  geoObjectCategories,
  geoObjects,
  guessCountries,
  questions,
  multipleChoiceQuestions,
  textAnswerQuestions,
} from "./schema.js";
import { seedCategories } from "./seedCategories.js";
import { seedGeoObjects } from "./seedGeoObjects.js";
import { seedGuessCountries } from "./seedGuessCountries.js";
import { seedQuestions } from "./seedQuestions.js";
import { seedMultipleChoiceQuestions } from "./seedMultipleChoiceQuestions.js";
import { seedTextAnswerQuestions } from "./seedTextAnswerQuestions.js";

// Ob ponovnem zagonu obstoječa vprašanja posodobi in odstrani tista, ki jih ni več v seznamu
try {
  await db.transaction(async (tx) => {
    // Kategorije in objekti morajo obstajati, preden se vprašanja sklicujejo nanje
    await tx
      .insert(categories)
      .values([...seedCategories])
      .onConflictDoUpdate({
        target: categories.id,
        set: { kind: sql`excluded.kind`, name: sql`excluded.name` },
      });
    await tx
      .insert(geoObjects)
      .values(seedGeoObjects.map(({ id, name, geometry }) => ({ id, name, geometry })))
      .onConflictDoUpdate({
        target: geoObjects.id,
        set: { name: sql`excluded.name`, geometry: sql`excluded.geometry` },
      });

    await tx.delete(questions).where(
      notInArray(
        questions.id,
        seedQuestions.map(({ id }) => id),
      ),
    );
    await tx
      .insert(questions)
      .values(seedQuestions)
      .onConflictDoUpdate({
        target: questions.id,
        set: {
          category: sql`excluded.category`,
          prompt: sql`excluded.prompt`,
          hint: sql`excluded.hint`,
          fact: sql`excluded.fact`,
          answer: sql`excluded.answer`,
          lng: sql`excluded.lng`,
          lat: sql`excluded.lat`,
          country: sql`excluded.country`,
          geoObjectId: sql`excluded.geo_object_id`,
        },
      });

    // Šele zdaj, ko nanje ne kaže nobeno vprašanje več, odstrani odvečne objekte in kategorije
    await tx.delete(geoObjects).where(
      notInArray(
        geoObjects.id,
        seedGeoObjects.map(({ id }) => id),
      ),
    );
    await tx.delete(categories).where(
      notInArray(
        categories.id,
        seedCategories.map(({ id }) => id),
      ),
    );
    // Povezave vsakič zapiše na novo, da se ujemajo s seznamom
    await tx.delete(geoObjectCategories);
    await tx
      .insert(geoObjectCategories)
      .values(
        seedGeoObjects.flatMap(({ id, categories: categoryIds }) =>
          categoryIds.map((categoryId) => ({ geoObjectId: id, categoryId })),
        ),
      );


    await tx.delete(guessCountries).where(
      notInArray(
        guessCountries.id,
        seedGuessCountries.map(({ id }) => id),
      ),
    );
    await tx
      .insert(guessCountries)
      .values(seedGuessCountries)
      .onConflictDoUpdate({
        target: guessCountries.id,
        set: {
          name: sql`excluded.name`,
          mapCountries: sql`excluded.map_countries`,
          aliases: sql`excluded.aliases`,
        },
      });

    await tx.delete(multipleChoiceQuestions).where(
      notInArray(
        multipleChoiceQuestions.id,
        seedMultipleChoiceQuestions.map(({ id }) => id),
      ),
    );
    await tx
      .insert(multipleChoiceQuestions)
      .values(seedMultipleChoiceQuestions)
      .onConflictDoUpdate({
        target: multipleChoiceQuestions.id,
        set: {
          category: sql`excluded.category`,
          prompt: sql`excluded.prompt`,
          options: sql`excluded.options`,
          answer: sql`excluded.answer`,
        },
      }
    );
    await tx.delete(textAnswerQuestions).where(
      notInArray(
        textAnswerQuestions.id,
        seedTextAnswerQuestions.map(({ id }) => id),
      ),
    );
    await tx
      .insert(textAnswerQuestions)
      .values(seedTextAnswerQuestions)
      .onConflictDoUpdate({
        target: textAnswerQuestions.id,
        set: {
          category: sql`excluded.category`,
          prompt: sql`excluded.prompt`,
          answer: sql`excluded.answer`,
        },
      });
  });
    

  const count = await db.$count(questions);
  const countryCount = await db.$count(guessCountries);
  const objectCount = await db.$count(geoObjects);
  console.log(
    `Seed uspešen, vprašanj v bazi: ${count}, držav za ugibanje: ${countryCount}, geografskih objektov: ${objectCount}`,
  );
} catch (error) {
  console.error("Seed ni uspel:", error instanceof Error ? error.message : error);
  console.error("Ali baza teče (docker compose up -d db) in ali so migracije izvedene (npm run db:migrate)?");
  process.exitCode = 1;
} finally {
  await pool.end();
}
