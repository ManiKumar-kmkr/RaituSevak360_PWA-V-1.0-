import apiClient, { getErrorMessage } from './api';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  ApiResponse,
  User,
  UserRole,
} from '../types';

export const authService = {
  /**
   * Register a new user with Full Name, Mobile Number, Email, and Password
   */
  async registerUser(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/register', {
        name: data.name.trim(),
        mobile: data.mobile.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        confirmPassword: data.confirmPassword,
        role: data.role,
      });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Sign in with Mobile Number and Password
   */
  async loginUser(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', {
        mobile: data.mobile.trim(),
        password: data.password,
      });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Request Google OAuth authorization URL from backend
   */
  async getGoogleAuthUrl(): Promise<string> {
    try {
      const response = await apiClient.get<{ success: boolean; authUrl?: string; message?: string }>(
        '/auth/google/start'
      );
      if (response.data.authUrl) {
        return response.data.authUrl;
      }
      throw new Error(response.data.message || 'Unable to start Google sign-in.');
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Exchange single-use Google OAuth handoff code for session token & user
   */
  async exchangeGoogleCode(code: string): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/google/exchange', { code });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Complete required contact profile (e.g., mobile number for new Google users)
   */
  async completeProfile(data: { mobile: string; name?: string }): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.post<ApiResponse<User>>('/auth/complete-profile', data);
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Request email-based password reset link
   */
  async requestPasswordReset(
    email: string
  ): Promise<{ success: boolean; message: string; devResetToken?: string }> {
    try {
      const response = await apiClient.post<{
        success: boolean;
        message: string;
        devResetToken?: string;
      }>('/auth/forgot-password', { email: email.trim().toLowerCase() });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Reset password using email reset token
   */
  async resetPassword(token: string, password: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post<{ success: boolean; message: string }>(
        '/auth/reset-password',
        { token, password }
      );
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Update selected role for the authenticated user
   */
  async updateUserRole(role: UserRole): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.post<ApiResponse<User>>('/auth/role', { role });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Switch role between farmer and seller for the authenticated user
   */
  async switchRole(role: 'farmer' | 'seller'): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.post<ApiResponse<User>>('/auth/switch-role', { role });
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Fetch current authenticated user profile
   */
  async getCurrentUser(): Promise<User> {
    try {
      const response = await apiClient.get<ApiResponse<User>>('/auth/me');
      if (response.data.data) {
        return response.data.data;
      }
      throw new Error('User profile not found');
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Log out user
   */
  async logoutUser(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignore network errors on logout
    }
  },
};

export default authService;
