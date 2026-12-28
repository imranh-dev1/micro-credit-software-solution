import { z } from "zod";

export const updateProfileSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, "Name must be at least 2 characters")
		.optional(),

	profileImage: z
		.string()
		.trim()
		.url("Invalid image URL")
		.or(z.literal(""))
		.optional(),

	phone: z
		.string()
		.trim()
		.regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi phone number")
		.optional(),

	address: z
		.string()
		.trim()
		.min(5, "Address must be at least 5 characters")
		.optional(),

	designation: z.string().trim().min(2, "Designation is required").optional(),
});

export const userValidation = {
	updateProfileSchema,
};
