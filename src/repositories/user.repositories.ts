
import {ApiError} from "../errors/api.error";
import {User} from "../models/user.model";
import {IUser, IUserListQuery} from "../interface/user.interface";
import {FilterQuery} from "mongoose";


class UserRepository {
    public async getList(query: IUserListQuery): Promise<[IUser[], number]> {
        const filterObj: FilterQuery<IUser> = {isVerified: true};//виводить тільки verified
        if(query.search) {
            filterObj.name = {$regex: query.search, $options: "i"};
            // filterObj.$or = [
            //     {name: {$regex: query.search, $options: "i"}},
            //     {email: {$regex: query.search, $options: "i"}}
            // ];
        }
        const skip = query.limit * (query.page - 1);
        return await Promise.all([

            User.find(filterObj).limit(query.limit).skip(skip),
            User.countDocuments(filterObj)
        ])
    };

    public async create(dto: Partial<IUser>): Promise<IUser> {
        return await User.create(dto);
    };

    public async getById(userId: string): Promise<IUser | null> {
        return await User.findById(userId).select("+password");;
    };

    public async getByEmail(email: string): Promise<IUser | null> {
        return await User.findOne({ email }).select("+password");
    };

    public async updateById(userId: string, dto: Partial<IUser>): Promise<IUser> {
        const user = await userRepository.updateById(userId, dto);
        if (!user) throw new ApiError("User not found", 404);

        return user;
    };


    public async deleteById(userId: string): Promise<void> {
        await User.deleteOne({ _id: userId });
    };

    public async setVerificationToken(userId: string, token: string): Promise<void> {
        await User.findByIdAndUpdate(userId, { verificationToken: token });
    };

}

export const userRepository = new UserRepository();