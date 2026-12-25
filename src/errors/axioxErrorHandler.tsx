// utils/axiosErrorHandler.ts
import { AxiosError } from "axios";

export const handleAxiosError = (error: AxiosError) => {
  console.error("Request failed", error.response?.status ?? "no response");
};
