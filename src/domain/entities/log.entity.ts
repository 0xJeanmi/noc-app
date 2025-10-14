import { Log } from "../../generated/prisma/client";

export enum LogSeverityLevel {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

export interface LogEntityOptions {
    message: string;
    level: LogSeverityLevel;
    origin: string;
    createdAt: Date;
}

export class LogEntity {

    public level: LogSeverityLevel;
    public message: string;
    public origin: string;
    public createdAt: Date;

    constructor(options: LogEntityOptions) {
        const { message, level, createdAt, origin } = options;

        this.message = message;
        this.level = level;
        this.origin = origin;
        this.createdAt = createdAt;
    }

    static fromJson(json: string): LogEntity {
        const { message, level, createdAt, origin } = JSON.parse(json);
        return LogEntity.create({ message, level, createdAt, origin });
    }

    static fromDB(object: any, database: string): LogEntity {
        const { message, level, createdAt, origin } = database === 'mongo' ? object.toObject() : object;
        return LogEntity.create({ message, level, createdAt, origin });
    }

    private static create(data: { message: string, level: any, createdAt: Date | string, origin?: string }): LogEntity {
        const { message, level, createdAt, origin } = data;

        if (!message || !level || !createdAt) {
            throw new Error("Invalid log data: missing required fields");
        }

        return new LogEntity({
            message,
            level: level as LogSeverityLevel,
            createdAt: createdAt instanceof Date ? createdAt : new Date(createdAt),
            origin: origin || 'unknown'
        });
    }

}