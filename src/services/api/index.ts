import { Api } from "./config";
import { requestHandler, responseHandler, errorHandler } from "./interceptors";


Api.interceptors.request.use(requestHandler, (error) => Promise.reject(error));
Api.interceptors.response.use(responseHandler, errorHandler);

export default Api;
