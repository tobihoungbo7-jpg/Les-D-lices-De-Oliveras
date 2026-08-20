/* Remplit la base en local — lancer avec : npx tsx --env-file=.env src/db/seed.ts */
import { db } from "./index";
import { runSeed } from "./seed-core";

runSeed(db)
  .then((r) => {
    console.log(`Seed OK — ${r.products} produits, ${r.images} images, ${r.reviews} avis.`);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
