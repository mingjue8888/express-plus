import ResponseError from "./response-error";

export default class TeapotResponseError extends ResponseError {
    getHttpResponseStatus(): number {
        return 418;
    }
}