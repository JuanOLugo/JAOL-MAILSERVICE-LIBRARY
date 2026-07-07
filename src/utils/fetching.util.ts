class Fetching {
    private url_microservice = "";
    public service_credentials: RequestCredentials = "include";

    // --- INTERNAL REQUEST HANDLER ---
    private async COMM(endpoint: string, config: RequestInit) {
        try {
            const url = this.buildUrl(endpoint);
            const response = await fetch(url, {
                ...config,
                credentials: this.service_credentials
            });

            const text = await response.text();

            if (!text.trim()) {
                throw new Error(`Empty response from microservice: ${response.status}`);
            }

            try {
                return JSON.parse(text.trim());
            } catch {
                throw new Error(`Microservice did not return valid JSON ${text}`);
            }

        } catch (error) {
            if (error instanceof Error) throw error;

            throw new Error(`Unexpected fetch error ${JSON.stringify(error)}`);
        }
    }

    // --- BUILD SAFE URL ---
    private buildUrl(endpoint: string) {
        const hasLeadingSlash = endpoint.startsWith("/");
        const base = this.url_microservice.replace(/\/+$/, "");
        const path = hasLeadingSlash ? endpoint : `/${endpoint}`;
        return base + path;
    }

    // --- PUBLIC METHODS ---
    public async GET(endpoint: string, headers?: HeadersInit) {
        return await this.COMM(endpoint, {
            method: "GET",
            headers: headers || {}
        });
    }

    public async POST(endpoint: string, data: any, headers?: HeadersInit) {
        const isForm = data instanceof FormData;

        return await this.COMM(endpoint, {
            method: "POST",
            body: isForm ? data : JSON.stringify(data),
            headers: headers || (isForm ? {} : {"Content-Type": "application/json"}),
        });
    }

    public async PUT(endpoint: string, data: any, headers?: HeadersInit) {
        return await this.COMM(endpoint, {
            method: "PUT",
            body: JSON.stringify(data),
            headers: headers || {"Content-Type": "application/json"}
        });
    }

    public async DELETE(endpoint: string, headers?: HeadersInit) {
        return await this.COMM(endpoint, {
            method: "DELETE",
            headers: headers || {}
        });
    }

    public async PATCH(endpoint: string, data: any, headers?: HeadersInit) {
        return await this.COMM(endpoint, {
            method: "PATCH",
            body: JSON.stringify(data),
            headers: headers || {"Content-Type": "application/json"}
        });
    }

    // --- SET BASE URL ---
    public SetUrlMicroservice(url: string) {
        if (!url || url.length === 0) {
            throw new Error("Invalid URL");
        }
        this.url_microservice = url.replace(/\/+$/, "");
    }
}

export default new Fetching();