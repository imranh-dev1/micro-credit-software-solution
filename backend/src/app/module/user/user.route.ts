import { Router } from "express";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UserController } from "./user.controller";
import { userValidation } from "./user.validation";

const router = Router();

router.patch(
	"/update",
	auth(Role.ADMIN, Role.BRANCH_MANAGER, Role.CEO, Role.LOAN_OFFICER),
	validateRequest(userValidation.updateProfileSchema),
	UserController.updateProfile,
);

export const UserRoutes = router;
