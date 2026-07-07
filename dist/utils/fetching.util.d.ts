declare class Fetching {
    private url_microservice;
    service_credentials: RequestCredentials;
    private COMM;
    private buildUrl;
    GET(endpoint: string, headers?: HeadersInit): Promise<any>;
    POST(endpoint: string, data: any, headers?: HeadersInit): Promise<any>;
    PUT(endpoint: string, data: any, headers?: HeadersInit): Promise<any>;
    DELETE(endpoint: string, headers?: HeadersInit): Promise<any>;
    PATCH(endpoint: string, data: any, headers?: HeadersInit): Promise<any>;
    SetUrlMicroservice(url: string): void;
}
declare const _default: Fetching;
export default _default;
//# sourceMappingURL=fetching.util.d.ts.map