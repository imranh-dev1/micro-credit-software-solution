import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "@/api/user.api";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data);
    },
  });
}
