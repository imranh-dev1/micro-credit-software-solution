import { Role } from "../../../generated/prisma/enums";

export interface RegisterPayload {
	email: string;
	password: string;
	name: string;
	fotherName: string;
	motherName: string;
	phone: string;
	address: string;
	nationalID: string;
	designation: string;
	salary: number;
}

export interface LoginPayload {
	email: string;
	password: string;
}

export interface IRequestUser {
	userId: string;
	email: string;
	name: string;
	role: Role;
}

