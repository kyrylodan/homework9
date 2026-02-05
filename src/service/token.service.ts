import jwt, { SignOptions } from "jsonwebtoken";

import { configs } from "../config/configs";

import {ApiError} from "../errors/api.error";
import {TokenTypeEnum} from "../enums/token-type.enum";
import {ITokenPair, ITokenPayload} from "../interface/token.interface";



class TokenServise {
    public generateTokens(payload: ITokenPayload): ITokenPair {
        const accessToken = jwt.sign(payload, configs.JWT_ACCESS_SECRET, {
                expiresIn: configs.JWT_ACCESS_EXPIRATION as SignOptions["expiresIn"],
        });
        const refreshToken = jwt.sign(payload, configs.JWT_REFRESH_SECRET, {
            expiresIn: configs.JWT_REFRESH_EXPIRATION as SignOptions["expiresIn"],
        });

        return { accessToken, refreshToken };
    }

    public verifyToken(token: string, type: TokenTypeEnum): ITokenPayload {
        try {
            let secret: string;

            switch (type) {
                case TokenTypeEnum.ACCESS:
                    secret = configs.JWT_ACCESS_SECRET;
                    break;

                case TokenTypeEnum.REFRESH:
                    secret = configs.JWT_REFRESH_SECRET;
                    break;
            }
            return jwt.verify(token, secret) as ITokenPayload;
        } catch (e) {
            console.error(e.message);
            throw new ApiError("Invalid token", 401);
        }
    }
}

export const tokenService = new TokenServise();