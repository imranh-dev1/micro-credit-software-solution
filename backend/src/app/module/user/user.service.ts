import httpStatus from "http-status";
import { UserStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/appError";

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

export const UserService = {
    getMe,
};