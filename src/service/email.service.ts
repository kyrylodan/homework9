import nodemailer, { Transporter } from "nodemailer";
import {configs} from "../config/configs";
import path from "node:path";
import * as handlebars from "handlebars";

import * as fs from "node:fs";
import {emailConstants} from "../constants/email.constants";
import {EmailTypeEnum} from "../enums/email-type.emum";
import {EmailTypeToPayload} from "../type/email-type-to-payload.type";
class EmailService {
    private transporter: Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            from: "No reply",
            auth: {
                user: configs.SMTP_EMAIL,
                pass: configs.SMTP_PASSWORD,
            }
        });
    }
    private compileTemplate(templateName: string, context: any) {
        const templatePath = path.join(process.cwd(), "src", "templates", "views", `${templateName}.hbs`);
        const source = fs.readFileSync(templatePath, "utf8");

        const template = handlebars.compile(source);

        return template(context);
    }
    public async sendMail<T extends EmailTypeEnum>(
        to: string,
        type: T,
        context: EmailTypeToPayload[T]
    ): Promise<void> {
        const { subject, template } = emailConstants[type];
        const html = this.compileTemplate(template, context);

        await this.transporter.sendMail({
            from: configs.SMTP_EMAIL,
            to,
            subject,
            html,
        });
    }
}
export const emailService = new EmailService();