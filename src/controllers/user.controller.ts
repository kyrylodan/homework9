import { NextFunction, Request, Response } from "express";
import {IUser, IUserListQuery} from "../interface/user.interface";
import {userService} from "../service/user.service";
import {ITokenPayload} from "../interface/token.interface";
import {UploadedFile} from "express-fileupload";
import {userPresenter} from "../presenters/user.presenter";
class UserController {
    public async getList(req: Request, res: Response, next: NextFunction) {
        try {
            const query = req.query as unknown as IUserListQuery;
            const users = await userService.getList(query);
            res.status(200).json(users);
        } catch (e) {
            next(e);
        }
    }

    public async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.params.id;
            const result = await userService.getById(userId as string);
            res.status(200).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async getMe(req: Request<{ userId: string }>, res: Response, next: NextFunction) {
        try {
            const userId = req.params.userId;
            const dto = req.body as Partial<IUser>;
            const result = await userService.updateById(userId, dto);
            res.status(200).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async updateMe(
        req: Request<{ userId: string }>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const userId = req.params.userId;
            const dto = req.body as Partial<IUser>;
            const result = await userService.updateById(userId, dto);
            res.json(result);
        } catch (e) {
            next(e);
        }
    }

    public async deleteMe(req: Request<{ userId: string }>, res: Response, next: NextFunction) {
        try {
            const userId = req.params.userId;
            await userService.deleteById(userId);
            res.status(200).json({});
        } catch (e) {
            next(e);
        }
    }

    public async uploadAvatar(
        req: Request<{ userId: string }>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;
            const avatar = req.files.avatar as UploadedFile;
            const user = await userService.uploadAvatar(jwtPayload, avatar);
            const result = userPresenter.toPublicResDto(user);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async deleteAvatar(req: Request, res: Response, next: NextFunction) {
        try {
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;
            const user = await userService.deleteAvatar(jwtPayload);
            const result = userPresenter.toPublicResDto(user);
            res.status(200).json(result);
        }
    catch (e) {
        next(e);
    }
    }
}
export const userController = new UserController();