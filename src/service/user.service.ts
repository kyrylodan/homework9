import {IUser, IUserListQuery, IUserListResponse} from "../interface/user.interface";
import {userRepository} from "../repositories/user.repositories";
import {ApiError} from "../errors/api.error";
import {ITokenPayload} from "../interface/token.interface";
import {UploadedFile} from "express-fileupload";
import {FileItemTypeEnum} from "../enums/file.item-type.enum";
import {s3Service} from "./s3.service";
import {userPresenter} from "../presenters/user.presenter";

class UserService {
    public async getList(query: IUserListQuery): Promise<IUserListResponse> {
        const [entities, total] = await userRepository.getList(query);
        return userPresenter.toListResDto(entities, total, query);
    }

    public async create(dto: Partial<IUser>): Promise<IUser> {
        if (!dto.name || dto.name.length < 3) {
            throw new ApiError("Name must be at least 3 characters", 400);
        }
        if (!dto.email || !dto.email.includes("@")) {
            throw new ApiError("Invalid email", 400);
        }
        if (!dto.password || dto.password.length < 6) {
            throw new ApiError("Password must be 6+ characters", 400);
        }
        if (!dto.age) {
            throw new ApiError("Age is required", 400);
        }

        return userRepository.create(dto);
    }

    public async getById(userId: string): Promise<IUser> {
        const user = await userRepository.getById(userId);
        if (!user) throw new ApiError("User not found", 404);

        return user;
    }

    public async updateById(userId: string, dto: Partial<IUser>): Promise<IUser> {
        const user = await userRepository.updateById(userId, dto);
        if (!user) throw new ApiError("User not found", 404);

        return user;
    }

    public async deleteById(userId: string): Promise<void> {
        await userRepository.deleteById(userId);
    }
    public async uploadAvatar(jwtPayload: ITokenPayload, file:UploadedFile ): Promise<IUser> {
        const user = await userRepository.getById(jwtPayload.userId);
        const avatar = await s3Service.uploadFile(file, FileItemTypeEnum.USER, user._id);
        console.log(avatar)
        const updateUser = await userRepository.updateById(user._id, {avatar});
        if(user.avatar) {
           throw new ApiError("You have an avatar", 200);
        }
        return updateUser;

    }

    public async deleteAvatar(jwtPayload: ITokenPayload): Promise<IUser> {
        const user = await userRepository.getById(jwtPayload.userId);

        if(!user.avatar) {
            throw new ApiError("Avatar not found", 404);
        }
        await s3Service.deleteFile(user.avatar);

        const updatedUser = await userRepository.updateById(
            user._id,
            { avatar: null }
        );

        return updatedUser;
    }
}

export const userService = new UserService();