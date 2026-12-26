import { Long } from "mongodb";
import { dbName, mongoClient } from "../lib/prisma";

async function main() {
  console.log("Starting backfill of null blog views...");

  try {
    const result = await mongoClient.db(dbName).command({
      update: "Blog",
      updates: [
        {
          q: { views: null },
          u: { $set: { views: Long.fromNumber(0) } },
          multi: true,
        },
      ],
    });

    console.log("Successfully backfilled blog views");
    console.log("Result:", result);
  } catch (error) {
    console.error("Error backfilling blog views:", error);
    process.exit(1);
  } finally {
    await mongoClient.close();
  }
}

main();
