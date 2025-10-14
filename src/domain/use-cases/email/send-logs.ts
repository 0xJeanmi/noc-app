import { LogRepository } from "../../repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { EmailService } from "../../../presentation/email/email.service";

interface SendLogsUseCase {
    execute(to: string) : Promise<boolean>;
}

type SuccessCallback = () => void | undefined;
type ErrorCallback = (error: string) => void | undefined;


export class SendLogs implements SendLogsUseCase {

    constructor(
        private readonly logRepository: LogRepository,
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}
    
    public async execute(to: string) {

        try {
            const emailService = new EmailService(this.logRepository);
            
            const response = await emailService.sendEmailWithFileSystemLogs(to);
            
            if (!response) throw new Error("Failed to send logs");

            this.successCallback?.();

            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);

            this.logRepository.saveLog(new LogEntity({ message: errorMessage, level: LogSeverityLevel.HIGH, createdAt: new Date(), origin: "use-cases/send-logs" }));

            this.errorCallback?.(errorMessage);

            return false;
        }
    
    }

}