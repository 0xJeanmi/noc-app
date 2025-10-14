import fs from "fs";

import { LogDataSource } from "../../domain/data-sources/log.data-source";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";


export class FileSystemDataSource implements LogDataSource {

    private readonly path = "logs/";
    private readonly allLogsPath = `${this.path}all-logs.log`;  
    private readonly lowLogsPath = `${this.path}low.log`;
    private readonly mediumLogsPath = `${this.path}medium.log`;
    private readonly highLogsPath = `${this.path}high.log`;

    constructor() {
        this.createLogsFiles();
    }

    private createLogsFiles = () => {
        if (!fs.existsSync(this.path)) {
            fs.mkdirSync(this.path);
        }
    
        const files = [this.allLogsPath, this.lowLogsPath, this.mediumLogsPath, this.highLogsPath]
        files.forEach(file => {
            if (!fs.existsSync(file)) {
                fs.writeFileSync(file, "");
            }
        });
    }

    async saveLog(log: LogEntity): Promise<void> {

        const logAsJson = `${ JSON.stringify(log) }\n`;
        fs.appendFileSync(this.allLogsPath, logAsJson);

        switch (log.level) {
            case LogSeverityLevel.LOW:
                fs.appendFileSync(this.lowLogsPath, logAsJson);
                break;
            case LogSeverityLevel.MEDIUM:
                fs.appendFileSync(this.mediumLogsPath, logAsJson);
                break;
            case LogSeverityLevel.HIGH:
                fs.appendFileSync(this.highLogsPath, logAsJson);
                break;
        }
    }

    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {

        switch (level) {
            case LogSeverityLevel.LOW:
                return this.getLogsFromPath(this.lowLogsPath);
            case LogSeverityLevel.MEDIUM:
                return this.getLogsFromPath(this.mediumLogsPath);
            case LogSeverityLevel.HIGH:
                return this.getLogsFromPath(this.highLogsPath);
            default:
                throw new Error("Invalid level");
        }
    }
    
    private async getLogsFromPath(path: string): Promise<LogEntity[]> {
        const fileContent = fs.readFileSync(path, "utf-8");
        return fileContent
            .split("\n")
            .filter(line => line.trim() !== "") // Filtrar líneas vacías
            .map(line => LogEntity.fromJson(line));
    }

}