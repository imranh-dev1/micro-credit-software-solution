import apiClient from "@/lib/apiClient";
import type { ApiResponse } from "./auth.api";
import { UpdateProfilePayload, User } from "@/types";

export async function updateProfile(payload: UpdateProfilePayload) {
  return apiClient<ApiResponse<User>>("/users/update", {
    method: "PATCH",
    body: payload,
  });
}
