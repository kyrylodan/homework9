import { Schema } from "mongoose";


export const PasswordHistorySchema = new Schema(
    {
        password: { type: String, required: true },
        changedAt: { type: Date, default: Date.now },
    },
    { _id: false }
);
