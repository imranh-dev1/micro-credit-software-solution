export type UserRole = "ADMIN" | "CEO" | "BRANCH_MANAGER" | "LOAN_OFFICER";
export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";
export type Gender = "MALE " | "FEMALE" | "OTHER";

export interface UpdateProfilePayload {
  name: string;
  profileImage: string;
  phone: string;
  address: string;
  designation: string;
}

export type User = {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  gender?: Gender;
  employee?: any;
  createdAt: string;
  updatedAt: string;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
