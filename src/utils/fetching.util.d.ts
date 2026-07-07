import type { HeadersInit, RequestCredentials } from "undici-types/fetch.js";
declare class fetching {
    private url_microservice;
    service_credentials: RequestCredentials;
    private COMM;
    GET(entry_point: string, data: Object, headers?: HeadersInit): Promise<any>;
    POST(entry_point: string, data: Object | FormData, headers?: HeadersInit): Promise<any>;
    PUT(entry_point: string, data: Object, headers?: HeadersInit): Promise<any>;
    DELETE(entry_point: string, data: Object, headers?: HeadersInit): Promise<any>;
    PATCH(entry_point: string, data: Object, headers?: HeadersInit): Promise<any>;
    SetUrlMicroservice(url_microservice: string): void;
}
declare const _default: fetching;
export default _default;
//# sourceMappingURL=fetching.util.d.ts.map