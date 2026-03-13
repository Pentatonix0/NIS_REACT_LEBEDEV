import axios, { AxiosError, AxiosHeaders } from "axios";
import { User } from "../types/user";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const axiosClient = axios.create();

axiosClient.interceptors.request.use((config) => {
  config.baseURL = config.baseURL ?? API_BASE_URL;
  config.headers = AxiosHeaders.from(config.headers);
  config.headers.set("Authorization", "Bearer demo-token");

  return config;
});

export function isAxiosAbortError(error: unknown): boolean {
  return error instanceof AxiosError && error.code === AxiosError.ERR_CANCELED;
}

export async function fetchUsersWithAxios(signal: AbortSignal): Promise<User[]> {
  const response = await axiosClient.get<User[]>("/users", { signal });

  return response.data.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email
  }));
}
