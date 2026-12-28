import apiClient from "@/lib/apiClient";

export interface CurrentUser {
  id: string;
  email: string;
  role: "CEO" | "BRANCH_MANAGER" | "LOAN_OFFICER";
  status: "ACTIVE" | "BLOCKED" | "DELETED";
  createdAt: string;
  updatedAt: string;
  employee: {
    name: string;
    profileImage: string;
    designation: string;
    phone: string;
    address: string;
  } | null;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export function userLogin(payload: { email: string; password: string }) {
  return apiClient("/auth/login", { method: "POST", body: payload });
}

export async function getMe(): Promise<CurrentUser> {
  const response = await apiClient<ApiResponse<CurrentUser>>("/auth/me", {
    method: "GET",
  });

  return response.data;
}

export function logout() {
  return apiClient("/auth/logout", { method: "POST" });
}
