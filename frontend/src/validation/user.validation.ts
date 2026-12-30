import z from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),

    newPassword: z
      .string()
      .min(8, "At least 8 characters are required.")
      .regex(/[A-Z]/, "One uppercase letter is required.")
      .regex(/[a-z]/, "One lowercase letter is required.")
      .regex(/[0-9]/, "One number is required.")
      .regex(/[^A-Za-z0-9]/, "One special character is required."),

    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),

  profileImage: z
    .string()
    .trim()
    .url("Please enter a valid image URL")
    .or(z.literal("")),

  phone: z
    .string()
    .trim()
    .regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi phone number"),

  address: z.string().trim().min(5, "Address must be at least 5 characters"),

  designation: z.string().trim().min(2, "Designation is required"),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
