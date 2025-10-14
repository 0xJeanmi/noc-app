import "dotenv/config";	
import { Server } from "./presentation/server";
import { envs } from "./config/plugins/envs.plugins";
import { MongoDatabase } from "./data/mongo_db/index";

(() => {
    main();
})();


async function main() {

    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME,
        user: envs.MONGO_USER,
        pass: envs.MONGO_PASS
    });

    Server.start();

}