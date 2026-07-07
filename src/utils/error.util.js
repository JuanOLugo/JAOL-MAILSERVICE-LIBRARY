"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ErrorHandler {
    constructor(statusError, ...messages) {
        const time = new Date().toISOString();
        const formattedMessage = `${time} ${messages.map(message => {
            try {
                const messageParsed = JSON.stringify(message);
                return messageParsed;
            }
            catch (error) {
                return message;
            }
        })}`;
        process.stdout.write(formattedMessage + " ");
        process.stdout.write("Email microservice - error");
        process.stdout.end();
    }
}
exports.default = ErrorHandler;
