import ResponseError from "./response-error";

export default class BadRequestResponseError extends ResponseError {
    getHttpResponseStatus(): number {
        return 400;
    }
}