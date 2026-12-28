import { z } from "zod";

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
