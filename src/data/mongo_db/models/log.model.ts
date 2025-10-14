import {model, Schema} from "mongoose";
import {LogSeverityLevel} from "../../../domain/entities/log.entity";

const LogSchema = new Schema({
    level: {
        type: String,
        required: true,
        enum: Object.values(LogSeverityLevel)
    },
    message: {
        type: String,
        required: true
    },
    origin: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: new Date()
    }
});

export const LogModel = model("Log", LogSchema);