import {IUser, IUserListQuery, IUserListResponse, IUserResponse} from "../interface/user.interface";
import {configs} from "../config/configs";


class UserPresenter {
    public toPublicResDto(entity: IUser): IUserResponse{
        return {
            _id: entity._id,
            name: entity.name,
            email: entity.email,
            age: entity.age,
            role: entity.role,
            avatar: entity.avatar ? `${configs.AWS_S3_ENDPOINT}/${entity.avatar}` : null,
            isVerified: entity.isVerified,
            isDeleted: entity.isDeleted,
        }
    }
    public toListResDto(entities: IUser[], total: number, query: IUserListQuery): IUserListResponse{
       return {
           data: entities.map(this.toPublicResDto),
           total,
           ...query,
       }
    }
}

export const userPresenter = new UserPresenter();