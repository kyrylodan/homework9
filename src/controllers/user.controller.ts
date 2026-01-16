import { NextFunction, Request, Response } from "express";
import {IUser} from "../interface/user.interface";
import {userService} from "../service/user.service";
class UserController {
    public async getList(req: Request, res: Response, next: NextFunction)  {
      try{
          const users = await userService.getList();
          res.status(200).json(users);
      }catch (e) {
          next(e);
      }
    }
    public async getById(req: Request, res: Response, next: NextFunction)  {
        try{
            const userId = req.params.id;
            const result = await userService.getById(userId as string);
            res.status(200).json(result);
        }catch (e) {
            next(e);
        }
    }
    public async getMe (req: Request<{userId: string}>, res: Response, next: NextFunction)  {
        try{
           const userId = req.params.userId;
           const dto = req.body as Partial<IUser>;
           const result = await userService.updateById(userId, dto);
           res.status(200).json(result);
        }catch (e) {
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
    public async deleteMe(req: Request<{userId: string}>, res: Response, next: NextFunction)  {
        try{
            const userId = req.params.userId;
            await userService.deleteById(userId);
            res.status(200).json({});
        }catch (e) {
            next(e);
        }
    }

}
export const userController = new UserController();