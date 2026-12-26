import { Router } from "express";
import { auth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { UserController } from "./user.controller";

const router = Router();
 
router.patch("/update", (req, res) => {
	// Logic to update user information
	res.send("User information updated successfully.");
});
