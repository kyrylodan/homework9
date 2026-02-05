import {ApiError} from "../errors/api.error";
        import { Request, Response, NextFunction } from "express";
import {TokenTypeEnum} from "../enums/token-type.enum";
import {tokenService} from "../service/token.service";
import {tokenRepository} from "../repositories/token.repositories";


class AuthMiddleware {
    public async checkAccessToken(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const header = req.headers.authorization;
            if (!header) {
                throw new ApiError("Token is not provided", 401);
            }
            const accessToken = header.split("Bearer ")[1];
            const payload = tokenService.verifyToken(
                accessToken || "",
                TokenTypeEnum.ACCESS,
            );

            const pair = await tokenRepository.findByParams({ accessToken } as any);
            if (!pair) {
                throw new ApiError("Token is not valid", 401);
            }
            res.locals.accessToken = accessToken;
            res.locals.jwtPayload = payload;

            next();
        } catch (e) {
            next(e);
        }
    }



}

export const authMiddleware = new AuthMiddleware();