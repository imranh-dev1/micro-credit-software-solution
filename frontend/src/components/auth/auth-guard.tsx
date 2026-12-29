"use client";

import { useGetMe } from "@/hooks";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import AuthLoading from "./auth-loading";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();

  const { data: user, isPending, isError } = useGetMe();

  const shouldRedirect = isError || (!isPending && !user);

  useEffect(() => {
    if (shouldRedirect) {
      router.replace("/login");
    }
  }, [shouldRedirect, router]);

  if (isPending || shouldRedirect) {
    return (
      <AuthLoading label={shouldRedirect ? "Redirecting..." : undefined} />
    );
  }

  return children;
}
