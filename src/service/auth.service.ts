import crypto from "crypto";
import {passwordService} from "./password.service";
import {userRepository} from "../repositories/user.repositories";
import {tokenRepository} from "../repositories/token.repositories";
import {ApiError} from "../errors/api.error";
import {ITokenPair, ITokenPayload} from "../interface/token.interface";
import {IChangePassword, IUser} from "../interface/user.interface";
import {EmailTypeEnum} from "../enums/email-type.emum";
import {emailService} from "./email.service";
import {tokenService} from "./token.service";
import {ISignIn, ISignUp} from "../interface/auth.interface";

class AuthService {
    public async signUp(dto: ISignUp): Promise<{ user: IUser; tokens: ITokenPair }> {

        await this.isEmailExistOrThrow(dto.email);

        const password = await passwordService.hashPassword(dto.password);

        const user = await userRepository.create({
            ...dto,
            password,
        });

        const tokens = tokenService.generateTokens({
            userId: user._id || "",
            role: user.role,
        });

        await tokenRepository.create({ ...tokens, _userId: user._id || "" });

        await emailService.sendMail(
            user.email,
            EmailTypeEnum.WELLCOME,
            { name: user.name }
        );

        return { user, tokens };
    }


    public async signIn(dto: ISignIn): Promise<{ user: IUser; tokens: ITokenPair }> {


        const user = await userRepository.getByEmail(dto.email);
        if (!user) {
            throw new ApiError("User not found", 404);
        }

        const isPasswordCorrect = await passwordService.comparePasswords(
            dto.password,
            user.password,
        );

        if (!isPasswordCorrect) {
            throw new ApiError("Invalid credentials", 401);
        }

        const tokens = tokenService.generateTokens({
            userId: user._id || "",
            role: user.role,
        });

        await tokenRepository.create({ ...tokens, _userId: user._id as string });

        return { user, tokens };
    }

    private async isEmailExistOrThrow(email: string): Promise<void> {
        const user = await userRepository.getByEmail(email);
        if (user) {
            throw new ApiError("Email already exists", 409);
        }
    }
    public async logout(accessToken: string): Promise<void> {
        await tokenRepository.deleteByParams({ accessToken } as any);

        await emailService.sendMail(
            "kyrylodan13@gmail.com",
            EmailTypeEnum.OLD_VISITOR,
            { name: "User" }
        );
    }
    public async logoutAll(userId: string): Promise<void> {
        await tokenRepository.deleteByParams({ _userId: userId } as any);

        await emailService.sendMail(
            "kyrylodan13@gmail.com",
            EmailTypeEnum.OLD_VISITOR,
            { name: "User" }
        );
    }

    public async sendVerificationEmail(email: string): Promise<void> {
        const user = await userRepository.getByEmail(email);
        if (!user) throw new ApiError("User not found", 404);
        if (user.isVerified) throw new ApiError("User already verified", 400);

        const verificationToken = crypto.randomBytes(32).toString("hex");

        await userRepository.setVerificationToken(user._id!, verificationToken);

        const verificationLink = `http://localhost:3000/auth/verify-email?token=${verificationToken}`;

        await emailService.sendMail(
            user.email,
            EmailTypeEnum.WELLCOME,
            { name: user.name, link: verificationLink } as any
        );
    }
    public async changePassword(jwtPayload: ITokenPayload, dto: IChangePassword): Promise<void> {
        const user = await userRepository.getById(jwtPayload.userId);

        // Перевірка старий пароль
        const isPasswordCorrect = await passwordService.comparePasswords(dto.oldPassword, user.password);
        if (!isPasswordCorrect) {
            throw new ApiError("Invalid old password", 401);
        }

        // Перевірка новий пароль на історію останніх 180 днів
        const now = new Date();
        const days180Ago = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);


        if (user.passwordHistory) {
            for (const old of user.passwordHistory) {
                if (old.changedAt >= days180Ago) {
                    const isOldPasswordUsed = await passwordService.comparePasswords(dto.password, old.password);
                    if (isOldPasswordUsed) {
                        throw new ApiError("You cannot reuse an old password from the last 180 days", 400);
                    }
                }
            }
        }

        //  Хешуємо новий пароль
        const hashedPassword = await passwordService.hashPassword(dto.password);

        //  Оновлюємо пароль і додаємо його в історію
        const updatedHistory = user.passwordHistory || [];
        updatedHistory.push({ password: hashedPassword, changedAt: now });

        await userRepository.updateById(jwtPayload.userId, {
            password: hashedPassword,
            passwordHistory: updatedHistory,
        });

        //  Видаляємо токени
        await tokenRepository.deleteByParams({ _userId: jwtPayload.userId });
    }



}

export const authService = new AuthService();