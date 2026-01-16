import {EmailTypeEnum} from "../enums/email-type.emum";

export const emailConstants = {
[EmailTypeEnum.WELLCOME]: {
    subject: "Welcome to our app",
    text: "Welcome to our app"
},
    [EmailTypeEnum.FORGOT_PASSWORD]: {
        subject: "Forgot password",
        template: "forgot-password"
    },
    [EmailTypeEnum.OLD_VISITOR]: {
        subject: "Old visitor",
        template: "old-visit"
    }
};