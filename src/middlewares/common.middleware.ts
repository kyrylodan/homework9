import {ApiError} from "../errors/api.error";
import {ObjectSchema} from "joi";
import {NextFunction, Request, Response} from "express";
import {isObjectIdOrHexString} from "mongoose";


class CommonMiddleware {
    public isIdValid(key: string) {
        return(req:Request, res:Response, next:NextFunction) => {
            try {
                if (!isObjectIdOrHexString(req.params[key])) {
                    throw new ApiError("Invalid id", 400);
                }
                next();
            }catch (e) {
                next(e);
            }
        };
    }
    public isBodyValid(validator:ObjectSchema) {
        return async (req: Request, res: Response, next: NextFunction) => {
            try {
                req.body = await validator.validateAsync(req.body);
                next();
            } catch (e: any) {
                next(new ApiError(e.details[0].message, 400));
            }
        }


    }

    public isQueryValid(validator:ObjectSchema){
        return async (req:Request, res:Response, next:NextFunction) => {
            try{
                req.body = await validator.validateAsync(req.query);
                next();
            }catch (e: any) {
                next(new ApiError(e.details[0].message, 400));
            }
        }

    }
}
export const commonMiddleware = new CommonMiddleware();