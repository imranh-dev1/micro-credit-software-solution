import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AuthService } from "./auth.service";
import config from "../../config";
import httpStatus from "http-status";
import { AppError } from "../../utils/appError";
import { RequestUser } from "../../middleware/checkAuth";

const registerUser = catchAsync(async (req: Request, res: Response) => {
	const payload = req.body;

	await AuthService.registerUser(payload);

	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User registered successfully",
		data: null,
	});
});

const loginUser = catchAsync(async (req: Request, res: Response) => {
	const payload = req.body;

	const result = await AuthService.loginUser(payload);

	const { accessToken, refreshToken } = result;

	res.cookie("accessToken", accessToken, {
		httpOnly: true,
		secure: config.node_env === "development" ? false : true,
		sameSite: config.node_env === "development" ? "lax" : "none",
		maxAge: 1000 * 60 * 60 * 24,
	});

	res.cookie("refreshToken", refreshToken, {
		httpOnly: true,
		secure: config.node_env === "development" ? false : true,
		sameSite: config.node_env === "development" ? "lax" : "none",
		maxAge: 1000 * 60 * 60 * 24 * 7,
	});

	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User logged in successfully",
		data: null,
	});
});

const logoutUser = catchAsync(async (_req: Request, res: Response) => {
	const cookieOptions = {
		httpOnly: true,
		secure: config.node_env === "development" ? false : true,
		sameSite:
			config.node_env === "development" ? ("lax" as const) : ("none" as const),
	};

	res.clearCookie("accessToken", cookieOptions);
	res.clearCookie("refreshToken", cookieOptions);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "User logged out successfully",
		data: null,
	});
});

const getMe = catchAsync(async (req: Request, res: Response) => {
	const user = req.user;

	if (!user) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"User information is missing in the request",
		);
	}

	const result = await AuthService.getMe(user);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "User profile fetched successfully",
		data: result,
	});
});

const changePassword = catchAsync(async (req: Request, res: Response) => {
	const user = req.user as RequestUser;

	const result = await AuthService.changePassword(user.userId, req.body);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Password changed successfully",
		data: result,
	});
});

export const AuthController = {
	registerUser,
	loginUser,
	logoutUser,
	getMe,
	changePassword,
};
