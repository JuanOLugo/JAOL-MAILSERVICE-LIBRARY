import fetchingUtil from "../../utils/fetching.util.js";
export class JolMailer {
    filesToSend = [];
    constructor(service_url) {
        fetchingUtil.SetUrlMicroservice(service_url);
    }
    async send(service_url) {
    }
    attachFiles() {
    }
}
//# sourceMappingURL=jol-mailer.js.map