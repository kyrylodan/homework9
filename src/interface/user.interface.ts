import { RoleEnum } from "../enums/role.enum";
import {IPasswordHistory} from "./pasword-history.interface";
import {OrderEnum} from "../enums/order.enum";
import {UserListOrderByEnum} from "../enums/user-list-order-by.enum";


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
export interface IUserListQuery {
    limit?: number;
    page?: number;
    orderBy?: UserListOrderByEnum;
    order?: OrderEnum;
    search?: string;
}

export interface IUserResponse extends Pick<IUser,
    |"_id"
    | "name"
    | "email"
    | "role"
    | "age"
    | "avatar"
    | "isDeleted"
    | "isVerified"
>{}
export interface IUserListResponse {
    data: IUserResponse[];
    total: number;

}
