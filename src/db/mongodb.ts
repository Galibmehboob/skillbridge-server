import { Db, MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

if (!uri) {
  throw new Error("Missing environment variable: MONGODB_URI");
}

if (!dbName) {
  throw new Error("Missing environment variable: DB_NAME");
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const client = new MongoClient(uri);

const clientPromise: Promise<MongoClient> =
  globalThis._mongoClientPromise ??
  client.connect().then((connectedClient) => {
    globalThis._mongoClientPromise = Promise.resolve(connectedClient);
    return connectedClient;
  });

if (process.env.NODE_ENV !== "production") {
  globalThis._mongoClientPromise = clientPromise;
}

const db: Db = client.db(dbName);

export { client, clientPromise, db };