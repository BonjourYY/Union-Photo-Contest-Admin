import { notifications } from "@mantine/notifications";
import axios, { type InternalAxiosRequestConfig } from "axios";

function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  if (config.headers) {
    config.headers.Accept = "application/json";
  }
  config.withCredentials = true;
  config.headers.Authorization =
    "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhZG1pbl9sb2dpbiI6MSwidHlwZSI6ImFkbWluIiwiaWF0IjoxNzc2OTYyMTc4LCJleHAiOjE3NzcxMzQ5Nzh9.S26u0sQtQZAUiOOH80GohrHstSQyw7rIjkkQCYpkbGw";
  return config;
}

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use(authRequestInterceptor);

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || error.message;
    notifications.show({ title: "Error", message, color: "red" });

    if (error.response?.status === 401) {
      const searchParams = new URLSearchParams();
      const redirectTo =
        searchParams.get("redirectTo") || window.location.pathname;
      // window.location.href = paths.auth.login.getHref(redirectTo);
      console.log(redirectTo);
    }

    return Promise.reject(error);
  },
);
