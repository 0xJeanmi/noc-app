import { MongoDatabase } from "./init";
import { envs } from "../../config/plugins/envs.plugin";
import mongoose from "mongoose";

describe("init Mongo Database", () => {

    afterAll(async () => {
        await mongoose.disconnect();
    });

    test("should connect to MongoDB", async () => {
        await MongoDatabase.connect({
            mongoUrl: envs.MONGO_URL,
            dbName: envs.MONGO_DB_NAME,
            user: envs.MONGO_USER,
            pass: envs.MONGO_PASS
        });
    });

    test("should return error if not connected to MongoDB", async () => {
        await expect(MongoDatabase.connect({
            mongoUrl: "mongodb://localhost:27017/",
            dbName: "test",
            user: "test",
            pass: "test"
        })).rejects.toThrow("Error connecting to MongoDB");
    });
});