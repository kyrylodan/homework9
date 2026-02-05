import { model, Schema } from "mongoose";
import { RoleEnum } from "../enums/role.enum";

import {PasswordHistorySchema} from "./password-history.model";
import {IUser} from "../interface/user.interface";

const userSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        age: { type: Number, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true, select: false },
        phone: { type: String },
        avatar: { type: String, required: false },
        role: { type: String, enum: Object.values(RoleEnum), default: RoleEnum.USER },
        isVerified: { type: Boolean, default: false },
        passwordHistory: { type: [PasswordHistorySchema], default: [] },
        isDeleted: { type: Boolean, default: false },


        verificationToken: { type: String, select: false },



    },

    {
        timestamps: true,
        versionKey: false,

    }
);

export const User = model<IUser>("User", userSchema);