import { Db, MongoClient } from "mongodb";
declare global {
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}
declare const client: MongoClient;
declare const clientPromise: Promise<MongoClient>;
declare const db: Db;
export { client, clientPromise, db };
//# sourceMappingURL=mongodb.d.ts.map