import {connect} from "mongoose";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { FileSystemDataSource } from "../../infrastructure/data-sources/file-system.data-source";
import { LogRepositoryImpl } from "../../infrastructure/repositories/log.repository.impl";



interface ConnectionOptions {
    mongoUrl: string;
    dbName: string;
    user: string;
    pass: string;
}

export class MongoDatabase {

    private static logRepository = new LogRepositoryImpl(new FileSystemDataSource());

    static async connect(options: ConnectionOptions) {

        try {

            await connect(options.mongoUrl, {
                dbName: options.dbName,
                user: options.user,
                pass: options.pass
            });

            console.log("Connected to MongoDB");
        } catch (error) {
            console.log(error);
            
            this.logRepository.saveLog(new LogEntity({ message: String(error), level: LogSeverityLevel.HIGH, createdAt: new Date(), origin: "data/mongo/init" }));
            
            throw new Error("Error connecting to MongoDB");
        }

        
    }

}