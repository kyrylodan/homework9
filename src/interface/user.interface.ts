import { RoleEnum } from "../enums/role.enum";
import {IPasswordHistory} from "./pasword-history.interface";


export interface IUser {
    _id?: string;
    name: string;
    email: string;
    password: string;
    age: number;
    role: RoleEnum;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
    verificationToken?: string;
    passwordHistory?: IPasswordHistory[];
}

export type ISignIn = Pick<IUser, "email" | "password">

export type IChangePassword = Pick<IUser, "password"> & { oldPassword: string };