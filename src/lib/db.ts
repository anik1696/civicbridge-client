import { Db, MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
  mongoDb?: Db;
};

export function getMongoDb(): Db {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB_NAME || "civicbridge";

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri);
  }
  if (!globalForMongo.mongoDb) {
    globalForMongo.mongoDb = globalForMongo.mongoClient.db(dbName);
  }

  return globalForMongo.mongoDb;
}
