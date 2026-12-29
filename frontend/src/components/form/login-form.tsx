"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { loginSchema } from "@/validation";
import { useGetMe, useLogin } from "@/hooks";
import AuthLoading from "../auth/auth-loading";

type LoginInput = z.infer<typeof loginSchema>;

const roleDashboard: Record<string, string> = {
  CEO: "/dashboard/ceo",
  ADMIN: "/dashboard/admin",
  BRANCH_MANAGER: "/dashboard/branch-manager",
  LOAN_OFFICER: "/dashboard/loan-officer",
};

type AuthUser = {
  role: string;
};

export function LoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "imranh.dev1@gmail.com",
      password: "imranh.dev1",
    },
  });

  const { mutate: login, isPending } = useLogin();

  const { data: user, isLoading: isUserLoading, isError } = useGetMe();

  console.log(user);
   
  useEffect(() => {
    if (isUserLoading || isError || !user?.role) return;

    const dashboard = roleDashboard[user.role];

    if (dashboard) {
      router.replace(dashboard);
    }
  }, [user, isUserLoading, isError, router]);

  const onSubmit = (data: LoginInput) => {
    login(data, {
      onSuccess: async (response) => {
        toast.success(response.message || "Login successful!");

        try {
          await queryClient.invalidateQueries({
            queryKey: ["user"],
            exact: true,
          });

          const loggedInUser = queryClient.getQueryData<AuthUser>(["user"]);

          const dashboard = loggedInUser?.role
            ? roleDashboard[loggedInUser.role]
            : undefined;

          if (dashboard) {
            router.replace(dashboard);
          } else {
            toast.error("Unable to identify your account role.");
          }
        } catch (error) {
          console.error("User refetch error:", error);
          toast.error("Unable to fetch user information.");
        }
      },

      onError: (error) => {
        console.error(error);
        toast.error(error.message || "Invalid email or password");
      },
    });
  };

  if (isUserLoading) {
    return <AuthLoading />;
  }

  if (user?.role && roleDashboard[user.role]) {
    return <AuthLoading label="Redirecting..." />;
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>

                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  autoComplete="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                />

                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <Link
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                    href="/forgot-password"
                  >
                    Forgot your password?
                  </Link>
                </div>

                <Input
                  id="password"
                  type="password"
                  placeholder="•••••••••••••"
                  autoComplete="current-password"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />

                {errors.password && (
                  <p className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </Field>

              <Field>
                <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending ? "Logging in..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
