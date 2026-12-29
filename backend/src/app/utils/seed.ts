import { Gender, Role, UserStatus } from "../../generated/prisma/enums";
import config from "../config";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

export const seedTesterAdmin = async () => {
    try {
        const isTesterAdminExist = await prisma.user.findUnique({
            where: {
                email: config.admin_email,
            },
        });

        if (isTesterAdminExist) {
            console.log("Tester Admin already exist............");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            config.admin_password,
            Number(config.bcryptSaltRounds)
        );

        const testerAdmin = await prisma.user.create({
            data: {
                email: config.admin_email,
                password: hashedPassword,
                role: Role.ADMIN,
                status: UserStatus.ACTIVE,
                isDeleted: false,
                gender: Gender.MALE,

                employee: {
                    create: {
                        name: "System Admin",
                        fotherName: "Dulal Hossain",
                        motherName: "Rubina",
                        profileImage: "https://i.ibb.co/fVmr53VN/imran-hossain.jpg",
                        phone: "01646048556",
                        address: "Dhaka, Bangladesh",
                        nationalID: "1234567890124",
                        designation: "System Administrator",
                        salary: 30000,
                    },
                },
            },
            include: {
                employee: true,
            },
        });

        console.log("Admin Created", testerAdmin);

    } catch (error) {
        console.log("Error Seeding Admin: ", error);

        await prisma.user.delete({
            where: {
                email: config.admin_email,
            },
        });
    }
};

export const seedTesterCeo = async () => {
    try {
        const isTesterSeoExist = await prisma.user.findUnique({
            where: {
                email: config.ceo_email,
            }
        })

        if (isTesterSeoExist) {
            console.log("Tester Seo already exist............");
            return
        }

        const hashedPassword = await bcrypt.hash(config.ceo_password, Number(config.bcryptSaltRounds))

        const testerCEO = await prisma.user.create({
            data: {
                email: config.ceo_email,
                password: hashedPassword,
                role: Role.CEO,
                status: UserStatus.ACTIVE,
                isDeleted: false,
                gender: Gender.MALE,

                employee: {
                    create: {
                        name: "CEO",
                        fotherName: "Dulal Hossain",
                        motherName: "Rubina",
                        profileImage: "https://i.ibb.co/fVmr53VN/imran-hossain.jpg",
                        phone: "01646048556",
                        address: "Dhaka, Bangladesh",
                        nationalID: "1234567890123",
                        designation: "Chief Executive Officer",
                        salary: 30000,
                    },
                },
            },
            include: {
                employee: true,
            },
        });
        console.log("CEO Created", testerCEO);

    } catch (error) {
        console.log("Error Seeding CEO: ", error)
        await prisma.user.delete({
            where: {
                email: config.ceo_email
            }
        })
    }
}

export const seedTesterBranchManager = async () => {
    try {
        const isTesterBranchManagerExist = await prisma.user.findUnique({
            where: {
                email: config.branch_manager_email,
            },
        });

        if (isTesterBranchManagerExist) {
            console.log("Tester Branch Manager already exist............");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            config.branch_manager_password,
            Number(config.bcryptSaltRounds)
        );

        const testerBranchManager = await prisma.user.create({
            data: {
                email: config.branch_manager_email,
                password: hashedPassword,
                role: Role.BRANCH_MANAGER,
                status: UserStatus.ACTIVE,
                isDeleted: false,
                gender: Gender.MALE,

                employee: {
                    create: {
                        name: "Branch Manager",
                        fotherName: "Dulal Hossain",
                        motherName: "Rubina",
                        profileImage: "https://i.ibb.co/fVmr53VN/imran-hossain.jpg",
                        phone: "01646048556",
                        address: "Dhaka, Bangladesh",
                        nationalID: "1234567890125",
                        designation: "Branch Manager",
                        salary: 25000,
                    },
                },
            },
            include: {
                employee: true,
            },
        });

        console.log("Branch Manager Created", testerBranchManager);

    } catch (error) {
        console.log("Error Seeding Branch Manager: ", error);

        await prisma.user.delete({
            where: {
                email: config.branch_manager_email,
            },
        });
    }
};

export const seedTesterLoanOfficer = async () => {
    try {
        const isTesterLoanOfficerExist = await prisma.user.findUnique({
            where: {
                email: config.loan_officer_email,
            },
        });

        if (isTesterLoanOfficerExist) {
            console.log("Tester Loan Officer already exist............");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            config.loan_officer_password,
            Number(config.bcryptSaltRounds)
        );

        const testerLoanOfficer = await prisma.user.create({
            data: {
                email: config.loan_officer_email,
                password: hashedPassword,
                role: Role.LOAN_OFFICER,
                status: UserStatus.ACTIVE,
                isDeleted: false,
                gender: Gender.MALE,

                employee: {
                    create: {
                        name: "Loan Officer",
                        fotherName: "Dulal Hossain",
                        motherName: "Rubina",
                        profileImage: "https://i.ibb.co/fVmr53VN/imran-hossain.jpg",
                        phone: "01646048556",
                        address: "Dhaka, Bangladesh",
                        nationalID: "1234567890126",
                        designation: "Loan Officer",
                        salary: 20000,
                    },
                },
            },
            include: {
                employee: true,
            },
        });

        console.log("Loan Officer Created", testerLoanOfficer);

    } catch (error) {
        console.log("Error Seeding Loan Officer: ", error);

        await prisma.user.delete({
            where: {
                email: config.loan_officer_email,
            },
        }).catch(() => null);
    }
};