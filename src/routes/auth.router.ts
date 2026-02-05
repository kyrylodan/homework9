import {commonMiddleware} from "../middlewares/common.middleware";
import {authController} from "../controllers/auth.controller";
import {UserValidator} from "../validator/user.validator";
import {Router} from "express";
import {authMiddleware} from "../middlewares/auth.middleware";


const router = Router();

router.post(
    "/sign-up",
    commonMiddleware.isBodyValid(UserValidator.create),
    authController.signUp,
);
router.post(
    "/sign-in",
    commonMiddleware.isBodyValid(UserValidator.signIn),
    authController.signIn,
);
router.post("/logout", authMiddleware.checkAccessToken, authController.logout);
router.post("/logout-all", authMiddleware   .checkAccessToken, authController.logoutAll);
router.post("/send-verification", authController.sendVerificationEmail);


router.post('/change-password',
    authMiddleware.checkAccessToken,
    commonMiddleware.isBodyValid(UserValidator.changePassword),
    authController.changePassword)

// router.post("/refresh",
//     authMiddleware.checkAccessToken,
//     authController.refresh,
//     );



export const authRouter = router;