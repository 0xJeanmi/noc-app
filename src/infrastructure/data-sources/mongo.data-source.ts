import { LogModel } from "../../data/mongo_db/index";
import { LogDataSource } from "../../domain/data-sources/log.data-source";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";


export class MongoDataSource implements LogDataSource {

    async saveLog(log: LogEntity): Promise<void> {
        await LogModel.create(log);
        console.log("Log saved to mongoDB");
    }

    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {
        const logs = await LogModel.find({ level });
        return logs.map(log => LogEntity.fromDB(log, 'mongo'));
    }

}
