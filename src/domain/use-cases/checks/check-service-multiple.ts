import { LogRepository } from "../../repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";

interface CheckServiceMultipleUseCase {
    execute(url: string) : Promise<boolean>;
}

type SuccessCallback = () => void | undefined;
type ErrorCallback = (error: string) => void | undefined;


export class CheckServiceMultiple implements CheckServiceMultipleUseCase {

    constructor(
        private readonly logRepository: LogRepository[],
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}

    private callLogs(log: LogEntity) {
        this.logRepository.forEach(repository => repository.saveLog(log));
    }
    
    public async execute(url: string) {

        try {
            const response = await fetch(url);
            
            if (!response.ok) throw new Error("Failed to fetch URL");

            this.callLogs(new LogEntity({ message: `URL fetched successfully: ${url}`, level: LogSeverityLevel.LOW, createdAt: new Date(), origin: "check-service" }));
            
            this.successCallback?.();

            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);

            this.callLogs(new LogEntity({ message: errorMessage, level: LogSeverityLevel.HIGH, createdAt: new Date(), origin: "check-service" }));

            this.errorCallback?.(errorMessage);

            return false;
        }
    
    }

}