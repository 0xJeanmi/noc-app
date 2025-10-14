import { LogRepository } from "../../repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";

interface CheckServiceUseCase {
    execute(url: string) : Promise<boolean>;
}

type SuccessCallback = () => void | undefined;
type ErrorCallback = (error: string) => void | undefined;


export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly logRepository: LogRepository,
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}
    
    public async execute(url: string) {

        try {
            const response = await fetch(url);
            
            if (!response.ok) throw new Error("Failed to fetch URL");

            this.logRepository.saveLog(new LogEntity({ message: `URL fetched successfully: ${url}`, level: LogSeverityLevel.LOW, createdAt: new Date(), origin: "check-service" }));
            
            this.successCallback?.();

            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);

            this.logRepository.saveLog(new LogEntity({ message: errorMessage, level: LogSeverityLevel.HIGH, createdAt: new Date(), origin: "check-service" }));

            this.errorCallback?.(errorMessage);

            return false;
        }
    
    }

}