
import {EmailPayloadCombined} from "./email-payload-combined.type";
import {EmailTypeEnum} from "../enums/email-type.emum";
import {PickRequired} from "./pick-required.type";


export type EmailTypeToPayload = {
    [EmailTypeEnum.WELLCOME]: PickRequired<EmailPayloadCombined, "name">
    [EmailTypeEnum.FORGOT_PASSWORD]: PickRequired<EmailPayloadCombined, "name" | "email">
    [EmailTypeEnum.OLD_VISITOR]: PickRequired<EmailPayloadCombined, "name">
};