import dotenv from "dotenv";
import mongo from "@prisma/orm-mongo/runtime";
import { contractFromJson } from "@prisma/orm-mongo/static";
import type { Scalars } from "@prisma/orm-mongo/components/runtime";
import { MongoClient } from "mongodb";
import type { Contract, Models } from "../prisma/contract.d.js";
import contractJson from "../prisma/contract.json" with { type: "json" };

dotenv.config({ quiet: true });

export const contract = contractFromJson<Contract>(contractJson);

const databaseUrl = process.env["DATABASE_URL"] ?? "";

export const dbName = (() => {
  try {
    return new URL(databaseUrl).pathname.replace(/^\//, "");
  } catch {
    return "";
  }
})();

export type BlogRow = Scalars<Models.unbound_Blog>;
export type ContactRow = Scalars<Models.unbound_Contact>;
export type ProjectRow = Scalars<Models.unbound_Project>;
export type UserRow = Scalars<Models.unbound_User>;

export const mongoClient =
  (globalThis as unknown as { mongoClient?: MongoClient }).mongoClient ??
  new MongoClient(databaseUrl);

const createDb = () => mongo({ contract, mongoClient, dbName });
type AppDb = ReturnType<typeof createDb>;

type PrismaGlobal = {
  mongoClient?: MongoClient;
  db?: AppDb;
};

const globalForPrisma = globalThis as unknown as PrismaGlobal;

export const db: AppDb = globalForPrisma.db ?? createDb();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.mongoClient = mongoClient;
  globalForPrisma.db = db;
}
