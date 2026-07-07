class ErrorHandler {
    constructor(statusError: number, ...messages: any[]) {
        const timestamp = new Date().toISOString();

        const serialized = messages
            .map(msg => this.safeStringify(msg))
            .join(" ");

        const finalLog = `${timestamp} [${statusError}] ${serialized} Email microservice - error\n`;

        process.stdout.write(finalLog);
    }

    private safeStringify(value: any): string {
        try {
            return JSON.stringify(value);
        } catch {
            return String(value);
        }
    }
}
export default ErrorHandler