import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/appError";
import type { IChangePassword, IRequestUser, RegisterPayload } from "./auth.interface";
import httpStatus from "http-status";
import bcrypt from "bcrypt";
import config from "../../config";
import crypto from "crypto";
import { UserStatus } from "../../../generated/prisma/enums";
import { jwtUtils } from "../../utils/jwt";
import { SignOptions } from "jsonwebtoken";

const registerUser = async (payload: RegisterPayload) => {
	const { name, password } = payload;
	const email = payload.email.trim().toLowerCase();

	const existingUser = await prisma.user.findUnique({
		where: {
			email,
		},
	});

	if (existingUser) {
		throw new AppError(
			httpStatus.CONFLICT,
			"User with this email already exists",
		);
	}

	const hashedPassword = await bcrypt.hash(
		password,
		Number(config.bcryptSaltRounds),
	);

	const otpValue = crypto.randomInt(100000, 999999).toString();
	const otpKey = `user-registeration-otp-${email}`;

	if (config.node_env === "development") {
		console.log(`OTP for ${email}: ${otpValue}`);
	}

	const expirationSeconds = 5 * 60;
};

const loginUser = async (payload: { email: string; password: string }) => {
	const { email, password } = payload;

	const user = await prisma.user.findUnique({
		where: {
			email,
		},
	});

	if (!user) {
		throw new AppError(httpStatus.UNAUTHORIZED, "User not found");
	}

	if (user.status === UserStatus.DELETED) {
		throw new AppError(httpStatus.UNAUTHORIZED, "User is deleted");
	}

	if (user.status === UserStatus.BLOCKED) {
		throw new AppError(httpStatus.UNAUTHORIZED, "User is blocked");
	}

	const isPasswordValid = await bcrypt.compare(password, user.password);

	if (!isPasswordValid) {
		throw new AppError(httpStatus.UNAUTHORIZED, "Invalid credentials");
	}

	const jwtPayload = {
		userId: user.id,
		email: user.email,
		role: user.role,
		status: user.status,
	};

	const accessToken = jwtUtils.createToken(
		jwtPayload,
		config.jwt_access_secret,
		config.jwt_access_expires_in as SignOptions,
	);

	const refreshToken = jwtUtils.createToken(
		jwtPayload,
		config.jwt_refresh_secret,
		config.jwt_refresh_expires_in as SignOptions,
	);

	return {
		accessToken,
		refreshToken,
	};
};

const getMe = async (user: IRequestUser) => {
	const profile = await prisma.user.findUnique({
		where: {
			id: user.userId,
		},
		select: {
			id: true,
			email: true,
			role: true,
			status: true,
			createdAt: true,
			updatedAt: true,
			employee: {
				select: {
					name: true,
					profileImage: true,
					designation: true,
					phone: true,
					address: true,
				},
			},
		},
	});

	if (!profile) {
		throw new AppError(httpStatus.NOT_FOUND, "User not found");
	}

	return profile;
};

const changePassword = async (userId: string, payload: IChangePassword) => {
	const { currentPassword, newPassword } = payload;

	const user = await prisma.user.findUnique({
		where: {
			id: userId,
			isDeleted: false,
		},
	});

	if (!user) {
		throw new AppError(httpStatus.NOT_FOUND, "User not found");
	}

	const isPasswordMatched = await bcrypt.compare(
		currentPassword,
		user.password,
	);

	if (!isPasswordMatched) {
		throw new AppError(
			httpStatus.UNAUTHORIZED,
			"Current password is incorrect",
		);
	}

	const isSamePassword = await bcrypt.compare(newPassword, user.password);

	if (isSamePassword) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"New password must be different from current password",
		);
	}

	const hashedPassword = await bcrypt.hash(
		newPassword,
		Number(config.bcryptSaltRounds),
	);

	await prisma.user.update({
		where: {
			id: user.id,
		},
		data: {
			password: hashedPassword,
		},
	});

	return null;
};

export const AuthService = {
	registerUser,
	loginUser,
	getMe,
	changePassword,
};
