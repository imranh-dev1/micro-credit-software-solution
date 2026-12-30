import { Router } from "express";
import { validateRequest } from "../../middleware/validateRequest";
import { authValidation } from "./auth.validation";
import { AuthController } from "./auth.controller";
import { auth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();

router.post(
	"/register",
	validateRequest(authValidation.registerSchema),
	AuthController.registerUser,
);

router.post(
	"/login",
	validateRequest(authValidation.loginSchema),
	AuthController.loginUser,
);

router.post("/logout", AuthController.logoutUser);

router.get(
	"/me",
	auth(Role.ADMIN, Role.BRANCH_MANAGER, Role.CEO, Role.LOAN_OFFICER),
	AuthController.getMe,
);

router.patch(
	"/change-password",
	auth(Role.ADMIN, Role.BRANCH_MANAGER, Role.CEO, Role.LOAN_OFFICER),
	AuthController.changePassword,
);

export const AuthRoutes = router;
