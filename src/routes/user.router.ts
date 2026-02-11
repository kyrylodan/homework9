import { Router } from "express";
import {authMiddleware} from "../middlewares/auth.middleware";
import {commonMiddleware} from "../middlewares/common.middleware";
import {userController} from "../controllers/user.controller";
import {UserValidator} from "../validator/user.validator";
import {fileMiddleware} from "../middlewares/file.middleware";




export const userRouter = Router();

userRouter.get("/",
    commonMiddleware.isQueryValid(UserValidator.listQuery),
    userController.getList);

userRouter.get("/me", authMiddleware.checkAccessToken, userController.getMe);
userRouter.put(
    "/me",
    authMiddleware.checkAccessToken,
    commonMiddleware.isBodyValid(UserValidator.update),
    userController.updateMe,
);
userRouter.delete("/me", authMiddleware.checkAccessToken, userController.deleteMe);
userRouter.post("/me/avatar",
    authMiddleware.checkAccessToken,
    fileMiddleware.isFileValid("avatar", {
        avatarSize: 2 * 1024 * 1024, // 2 MB
        avatarTypes: ["image/png", "image/jpeg", "image/jpg"],
    }),
    userController.uploadAvatar,
);
userRouter.get(
    "/:userId",
    commonMiddleware.isIdValid("userId"),
    userController.getById,
);
userRouter.delete(
    "/avatar",
    authMiddleware.checkAccessToken,
    userController.deleteAvatar
);
