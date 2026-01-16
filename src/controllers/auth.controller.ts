import { NextFunction, Request, Response } from "express";
import {IChangePassword, ISignIn, IUser} from "../interface/user.interface";
import {ITokenPayload} from "../interface/token.interface";
import {authService} from "../service/auth.service";
class AuthController {
    public async signUp (req: Request, res: Response, next: NextFunction)  {
        try{
            const dto = req.body as IUser;
            const result = await authService.signUp(dto);
            res.status(201).json(result);
        }catch (e) {
            next(e);
        }
    }
    public async signIn (req: Request, res: Response, next: NextFunction)  {
        try{
            const dto = req.body as ISignIn;
            const result = await authService.signIn(dto);
            res.status(200).json(result);
        }catch (e) {
            next(e);
        }
    }
    public async logout (req: Request, res: Response, next: NextFunction)  {
        try{
            const accessToken = res.locals.accessToken;
            await authService.logout(accessToken);
            res.status(200).json({});
        }catch (e) {
            next(e);
        }
    }
    public async logoutAll (req: Request, res: Response, next: NextFunction)  {
        try{
            const userId = res.locals.jwtPayload.userId;
            await authService.logoutAll(userId);
            res.status(200).json({});
        }catch (e) {
            next(e);
        }
    }
    public async sendVerificationEmail (req: Request, res: Response, next: NextFunction)  {
        try{
            const {email} = req.body;
            await authService.sendVerificationEmail(email);
            res.status(200).json({});
        }catch (e) {
            next(e);
        }
    }
    public async changePassword (req: Request, res: Response, next: NextFunction)  {
        try{
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;
            const dto = req.body as IChangePassword;
            await authService.changePassword(jwtPayload, dto);
            res.status(200).json({});
        }catch (e) {
            next(e);
        }
    }

}
export const authController = new AuthController();