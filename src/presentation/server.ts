import { CheckService } from "../domain/use-cases/checks/check-service";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";

import { FileSystemDataSource } from "../infrastructure/data-sources/file-system.data-source";
import { MongoDataSource } from "../infrastructure/data-sources/mongo.data-source";
import { PostgresDataSource } from "../infrastructure/data-sources/postgres.data-source";

import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl";
import { CronService } from "./cron/cron-service";

import { SendLogs } from "../domain/use-cases/email/send-logs";

const logFileSystemRepository = new LogRepositoryImpl(new FileSystemDataSource());
const logMongoRepository = new LogRepositoryImpl(new MongoDataSource());
const logPostgresRepository = new LogRepositoryImpl(new PostgresDataSource());

export class Server {

    public static async start() {

        // CHECK SERVICE - MULTIPLE LOG DATA SOURCES
        CronService.createJob( 
            "*/5 * * * * *", 
            () => {
                new CheckServiceMultiple
                (
                    [logMongoRepository, logPostgresRepository, logFileSystemRepository],
                    () => console.log("URL fetched successfully"),
                    (error) => console.error(error)
                )
                    .execute("https://google.com");
            }
        );

        // EMAIL SENDING
        // new SendLogs
        // (
        //     logFileSystemRepository,
        //     () => console.log("Logs sent successfully"),
        //     (error) => console.error(error)
        // )
        //     .execute("jeanm0804@gmail.com");


        // CHECK SERVICE - SINGLE LOG DATA SOURCE
        // CronService.createJob( 
        //     "*/5 * * * * *", 
        //     () => {
        //         new CheckService
        //         (
        //             logMongoRepository,
        //             () => console.log("URL fetched successfully"),
        //             (error) => console.error(error)
        //         )
        //             .execute("https://google.com");
        //     }
        // );
    }
}