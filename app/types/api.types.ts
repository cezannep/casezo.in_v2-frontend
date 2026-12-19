export type AuthRole = 'user' | 'advocate' | 'admin';

export interface ApiMessageResponse {
  message: string;
}

export interface UserRegisterRequest {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
}

export interface UserRegisterResponse {
  message: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
  };
}

export interface UserLoginRequest {
  email: string;
  password: string;
}

export interface UserLoginResponse {
  message: string;
  user: {
    id: string;
    fullName: string;
    email: string;
  };
}

export interface AdvocateRegisterRequest extends UserRegisterRequest {
  enrollmentNumber: string;
}

export interface AdvocateRegisterResponse {
  message: string;
  user: {
    id: string;
    advocateId: string;
    enrollmentNumber: string;
    fullName: string;
    email: string;
    phone: string;
    role: AuthRole;
    verificationStatus: string;
  };
}

export interface AdvocateLoginRequest {
  email: string;
  password: string;
}

export interface AdvocateLoginResponse {
  message: string;
  user: {
    id: string;
    fullName: string;
    role: AuthRole;
  };
}

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  message: string;
  admin: {
    id: string;
    fullName: string;
    email: string;
    role: AuthRole;
  };
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  message: string;
  resetToken: string;
}

export interface VerifyEmailResponse {
  message: string;
  role: AuthRole;
}

export interface SessionVerifyResponse {
  message: string;
  user: {
    email: string;
    role: AuthRole;
  };
}

export interface ResetPasswordRequest {
  email: string;
  resetToken: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AdminUserStatusResponse {
  message: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: AuthRole;
    status: string;
  };
}

export interface AdminListedUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: AuthRole;
  status: string;
  createdAt?: string;
}

export interface AdminUsersListResponse {
  message: string;
  users: AdminListedUser[];
}

export interface AdminListedAdvocate {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  enrollmentNumber: string;
  specialization: string[];
  experience: number;
  verificationStatus: string;
  accountStatus: string;
  isAvailable: boolean;
  createdAt?: string;
}

export interface AdminAdvocatesListResponse {
  message: string;
  advocates: AdminListedAdvocate[];
}

export interface AdminAdvocateStatusResponse {
  message: string;
  advocate: {
    id: string;
    userId: string;
    enrollmentNumber: string;
    verificationStatus: string;
  };
}
