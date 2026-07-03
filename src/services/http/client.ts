import axios from "axios";
import { env } from "@/config/env";

export const api = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // ponto único para tratamento de erro global (log, toast, refresh token)
    return Promise.reject(error);
  },
);
