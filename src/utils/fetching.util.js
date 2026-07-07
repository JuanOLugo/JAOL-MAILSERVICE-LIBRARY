"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_util_1 = __importDefault(require("./error.util.ts"));
class fetching {
    constructor() {
        this.url_microservice = "";
        this.service_credentials = "include";
    }
    async COMM(entry_point, config) {
        const haveSlash = entry_point[0] === "/";
        const haveUrlMicroservice = this.url_microservice.length > 0 || this.url_microservice.includes("http://") || this.url_microservice.includes("https://");
        try {
            const response = await fetch(`${this.url_microservice}${haveUrlMicroservice && !haveSlash && "/"}${entry_point}`, {
                ...config,
                credentials: this.service_credentials
            });
            const response_text = await response.text();
            if (!response_text) {
                throw new error_util_1.default(10, `Could not get microservice response: ${response.status}`);
            }
            const remove_spacing_text = response_text.replace("\n", "");
            const parse_response = JSON.parse(remove_spacing_text);
            return parse_response;
        }
        catch (error) {
            throw new error_util_1.default(15, error);
        }
    }
    async GET(entry_point, data, headers) {
        const response = await this.COMM(entry_point, {
            body: JSON.stringify(data),
            headers: headers || {},
            method: "GET",
        });
        return response;
    }
    async POST(entry_point, data, headers) {
        const isFormData = data instanceof FormData;
        const response = await this.COMM(entry_point, {
            body: isFormData ? data : JSON.stringify(data),
            headers: headers || {},
            method: "POST",
        });
        return response;
    }
    async PUT(entry_point, data, headers) {
        const response = await this.COMM(entry_point, {
            body: JSON.stringify(data),
            headers: headers || {},
            method: "PUT",
        });
        return response;
    }
    async DELETE(entry_point, data, headers) {
        const response = await this.COMM(entry_point, {
            headers: headers || {},
            method: "DELETE",
        });
        return response;
    }
    async PATCH(entry_point, data, headers) {
        const response = await this.COMM(entry_point, {
            body: JSON.stringify(data),
            headers: headers || {},
            method: "PATCH",
        });
        return response;
    }
    SetUrlMicroservice(url_microservice) {
        const haveFinalSlash = url_microservice[url_microservice.length - 1] === "/";
        if (haveFinalSlash) {
            url_microservice = url_microservice.slice(url_microservice.length - 1, url_microservice.length);
        }
        this.url_microservice = url_microservice;
    }
}
exports.default = new fetching();
