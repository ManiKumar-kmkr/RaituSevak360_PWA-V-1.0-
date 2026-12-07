export type UserRole = 'farmer' | 'seller' | 'expert' | 'student' | 'govt' | 'government';

export type AuthProvider = 'email' | 'google';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  authProvider?: AuthProvider;
  avatarUrl?: string;
  role?: UserRole;
  language?: string;
  isVerified?: boolean;
  createdAt?: string;
}

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  englishLabel: string;
}

export interface RoleOption {
  id: UserRole;
  title: string;
  nativeTitle: string;
  description: string;
  destinationRoute: string;
}

export interface LoginRequest {
  mobile: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword?: string;
  role?: UserRole;
  termsAccepted: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
  isNewUser?: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  token?: string;
  error?: string;
}
