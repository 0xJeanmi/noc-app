import nodemailer from "nodemailer";
import { envs } from "../../config/plugins/envs.plugins";
import { LogRepository } from "../../domain/repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

interface SendEmailOptions {
    to: string | string[];
    subject: string;
    body: string;
    attachments?: Attachment[];
}

interface Attachment {
    filename: string;
    path: string;
}

export class EmailService {

    private transporter = nodemailer.createTransport({
        service: envs.MAILER_PROVIDER,
        auth: {
            user: envs.MAILER_EMAIL,
            pass: envs.MAILER_SECRET
        }
    });

    constructor(
        private readonly logRepository: LogRepository
    ) {}

    async sendEmail(options: SendEmailOptions): Promise<boolean> {

        try {
            const { to, subject, body, attachments } = options;

            await this.transporter.sendMail({
                from: envs.MAILER_EMAIL,
                to,
                subject,
                html: body,
                attachments
            });

            this.logRepository.saveLog(new LogEntity({ message: `Email sent successfully to ${to}`, level: LogSeverityLevel.LOW, createdAt: new Date(), origin: "email-service" }));

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            this.logRepository.saveLog(new LogEntity({ message: errorMessage, level: LogSeverityLevel.HIGH, createdAt: new Date(), origin: "email-service" }));
            return false;
        }

        return true;

    }

    async sendEmailWithFileSystemLogs(to: string | string[]): Promise<boolean> {
        const subject = "Logs from the system";
        const htmlBody = `
            <h1>Logs from the system</h1>
            <p>Logs from the system</p>
        `;
        const attachments: Attachment[] = [
            { filename: "all-logs.log", path: "logs/all-logs.log" },
            { filename: "low.log", path: "logs/low.log" },
            { filename: "medium.log", path: "logs/medium.log" },
            { filename: "high.log", path: "logs/high.log" }
        ];

        return this.sendEmail({
            to,
            subject,
            body: htmlBody,
            attachments
        });
    }

}   