import { PrismaClient } from "../../generated/prisma";
import { LogDataSource } from "../../domain/data-sources/log.data-source";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

const prisma = new PrismaClient();

export class PostgresDataSource implements LogDataSource {

    async saveLog(log: LogEntity): Promise<void> {
        
        await prisma.log.create({
            data: {
                ...log
            }
        });
        console.log("Log saved to PostgresSQL");
    }

    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {
        const logs = await prisma.log.findMany({ where: { level } });
        return logs.map(log => LogEntity.fromDB(log, 'postgres'));
    }

}
