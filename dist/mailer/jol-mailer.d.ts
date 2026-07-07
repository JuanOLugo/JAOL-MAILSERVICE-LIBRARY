import { ISendEmail, ISmtpConfig } from "./jol.mailer.interface";
export declare class JolMailer {
    private formData;
    private smtpConfig;
    constructor(service_url: string);
    send(emailCfg: ISendEmail): Promise<any>;
    attachFiles(...files: {
        fileName: string;
        fileBuffer: NonSharedBuffer;
    }[]): void;
    attachMessageHtml(fileBuffer: NonSharedBuffer): void;
    private buildFormData;
    setSmtpConfig(smtpConfig: ISmtpConfig): void;
}
//# sourceMappingURL=jol-mailer.d.ts.map