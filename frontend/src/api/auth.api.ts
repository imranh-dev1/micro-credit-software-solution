import apiClient from "@/lib/apiClient";
import { ChangePasswordPayload } from "@/types";

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export function userLogin(payload: { email: string; password: string }) {
  return apiClient("/auth/login", { method: "POST", body: payload });
}

export async function getMe() {
  return apiClient("/auth/me", { method: "GET" });
}

export function logout() {
  return apiClient("/auth/logout", { method: "POST" });
}

export async function changePassword(payload: ChangePasswordPayload) {
  return apiClient<ApiResponse<null>>("/auth/change-password", {
    method: "PATCH",
    body: payload,
  });
}
