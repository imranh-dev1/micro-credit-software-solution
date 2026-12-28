import httpStatus from "http-status";
import { UserStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/appError";
import type { UpdateProfilePayload } from "./user.interface";

const getMe = async (userId: string) => {
	const user = await prisma.user.findUnique({
		where: {
			id: userId,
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

	if (!user) {
		throw new AppError(httpStatus.NOT_FOUND, "User not found");
	}

	if (user.status !== UserStatus.ACTIVE) {
		throw new AppError(httpStatus.FORBIDDEN, "User is not active");
	}

	return user;
};

const updateProfile = async (userId: string, payload: UpdateProfilePayload) => {
	const user = await prisma.user.findUnique({
		where: { id: userId },
	});

	if (!user) {
		throw new AppError(httpStatus.NOT_FOUND, "User not found");
	}

	if (user.status !== UserStatus.ACTIVE) {
		throw new AppError(httpStatus.FORBIDDEN, "User is not active");
	}

	const employee = await prisma.employee.findUnique({
		where: { userID: userId },
	});

	if (!employee) {
		throw new AppError(httpStatus.NOT_FOUND, "Employee profile not found");
	}

	const updatedEmployee = await prisma.employee.update({
		where: { userID: userId },
		data: payload,
		select: {
			name: true,
			profileImage: true,
			designation: true,
			phone: true,
			address: true,
		},
	});

	return {
		id: user.id,
		email: user.email,
		role: user.role,
		status: user.status,
		createdAt: user.createdAt,
		updatedAt: user.updatedAt,
		employee: updatedEmployee,
	};
};

export const UserService = {
	getMe,
	updateProfile,
};
