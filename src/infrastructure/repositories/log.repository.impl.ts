import { LogRepository } from "../../domain/repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogDataSource } from "../../domain/data-sources/log.data-source";


export class LogRepositoryImpl implements LogRepository {

    constructor(
        private readonly logDataSource: LogDataSource
    ) {}

    async saveLog(log: LogEntity): Promise<void> {
        await this.logDataSource.saveLog(log);
    }

    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {
        return await this.logDataSource.getLogs(level);
    }

}