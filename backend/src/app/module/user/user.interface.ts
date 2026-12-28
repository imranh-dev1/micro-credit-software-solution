import type { z } from "zod";
import type { updateProfileSchema } from "./user.validation";

export type UpdateProfilePayload = z.infer<typeof updateProfileSchema>;
