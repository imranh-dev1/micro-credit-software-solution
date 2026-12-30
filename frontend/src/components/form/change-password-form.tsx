"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  CircleCheck,
  CircleX,
  Shield,
  ShieldOff,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChangePasswordFormValues, changePasswordSchema } from "@/validation";

const changePassword = async (payload: ChangePasswordFormValues) => {
  const response = await fetch("/api/auth/change-password", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      result?.message || result?.error || "Failed to update password.",
    );
  }

  return result;
};

export default function ChangePasswordForm() {
  const router = useRouter();

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPassword = form.watch("newPassword") || "";

  const passwordRequirements = [
    {
      label: "At least 8 characters long",
      valid: newPassword.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(newPassword),
    },
    {
      label: "One lowercase letter (a-z)",
      valid: /[a-z]/.test(newPassword),
    },
    {
      label: "One number (0-9)",
      valid: /[0-9]/.test(newPassword),
    },
    {
      label: "One special character (!@#$%^&*)",
      valid: /[^A-Za-z0-9]/.test(newPassword),
    },
  ];

  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,

    onSuccess: (result) => {
      toast.success(result?.message || "Password updated successfully.");

      form.reset();

      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
    },

    onError: (error: Error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  const onSubmit = (data: ChangePasswordFormValues) => {
    mutate(data);
  };

  const handleCancel = () => {
    form.reset();
    router.back();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] items-center">
      <div className="min-w-0">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Shield className="size-6 text-primary" strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Change Password
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Update your password to keep your account secure
            </p>
          </div>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {/* Current Password */}
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 pt-4">
                    <LockKeyhole className="size-3.5 text-muted-foreground" />
                    Current Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showCurrent ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Enter current password"
                        className="h-9 pr-9"
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowCurrent((prev) => !prev)}
                        className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-muted-foreground"
                        aria-label={
                          showCurrent
                            ? "Hide current password"
                            : "Show current password"
                        }
                      >
                        {showCurrent ? (
                          <Eye className="size-4" />
                        ) : (
                          <EyeOff className="size-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* New Password */}
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <LockKeyhole className="size-3.5 text-muted-foreground" />
                    New Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showNew ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Enter new password"
                        className="h-9 pr-10"
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowNew((prev) => !prev)}
                        className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-muted-foreground"
                        aria-label={
                          showNew ? "Hide new password" : "Show new password"
                        }
                      >
                        {showNew ? (
                          <Eye className="size-4" />
                        ) : (
                          <EyeOff className="size-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Confirm Password */}
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <LockKeyhole className="size-3.5 text-muted-foreground" />
                    Confirm New Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showConfirm ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Confirm new password"
                        className="h-9 pr-9"
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowConfirm((prev) => !prev)}
                        className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-muted-foreground"
                        aria-label={
                          showConfirm
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirm ? (
                          <Eye className="size-4" />
                        ) : (
                          <EyeOff className="size-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <Separator />

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-center">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isPending}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={!form.formState.isValid || isPending}
              >
                {isPending ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Password Requirements */}
      <Card className="h-fit border-border bg-muted/30 shadow-none">
        <CardContent className="space-y-6 px-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />

              <h3 className="text-sm font-semibold text-foreground">
                Password Requirements
              </h3>
            </div>

            <p className="text-xs leading-5 text-muted-foreground">
              Your new password must meet all the following security
              requirements.
            </p>
          </div>

          <div className="space-y-3">
            {passwordRequirements.map((requirement) => (
              <div
                key={requirement.label}
                className="flex items-center gap-2.5"
              >
                {requirement.valid ? (
                  <CircleCheck className="size-4 shrink-0 text-green-600" />
                ) : (
                  <CircleX className="size-4 shrink-0 text-muted-foreground/60" />
                )}

                <span
                  className={
                    requirement.valid
                      ? "text-sm text-foreground"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {requirement.label}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldOff className="size-4 text-primary" />

              <h4 className="text-sm font-semibold text-foreground">
                Security Tips
              </h4>
            </div>  

            <ul className="space-y-2.5 text-xs leading-5 text-muted-foreground">
              <li>• Never share your password with anyone.</li>
              <li>• Use a unique password for each account.</li>
              <li>• Avoid using personal information.</li>
              <li>• Consider using a password manager.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
