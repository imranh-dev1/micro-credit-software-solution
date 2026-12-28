import apiClient from "@/lib/apiClient";
import type { ApiResponse, CurrentUser } from "./auth.api";

export interface UpdateProfilePayload {
  name: string;
  profileImage: string;
  phone: string;
  address: string;
  designation: string;
}

export async function updateProfile(
  payload: UpdateProfilePayload,
): Promise<CurrentUser> {
  const response = await apiClient<ApiResponse<CurrentUser>>("/users/update", {
    method: "PATCH",
    body: payload,
  });

  return response.data;
}
