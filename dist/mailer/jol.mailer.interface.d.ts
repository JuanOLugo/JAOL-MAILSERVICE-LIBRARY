export interface ISendEmail {
    serviceName: string;
    from: string;
    subject: string;
    to: string[];
    cc: string[];
    text?: string;
}
export interface ISmtpConfig {
    email_smtp: string;
    token_smtp: string;
    host_smtp: string;
    port_smtp: number;
}
//# sourceMappingURL=jol.mailer.interface.d.ts.map