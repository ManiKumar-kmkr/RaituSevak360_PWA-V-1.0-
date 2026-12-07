import {
  loginSchema,
  registerSchema,
  completeProfileSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '../validations';
import { useAuthStore } from '../store/auth-store';

describe('Frontend Authentication Validations & Session Store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  test('loginSchema requires valid 10-digit Indian mobile number and password', () => {
    expect(
      loginSchema.safeParse({ mobile: '9876543210', password: 'secret' }).success
    ).toBe(true);
    expect(
      loginSchema.safeParse({ mobile: '12345', password: 'secret' }).success
    ).toBe(false);
    expect(
      loginSchema.safeParse({ mobile: '9876543210', password: '' }).success
    ).toBe(false);
  });

  test('registerSchema requires Full Name, +91 Mobile, Email, Password, Confirm Password, and Terms', () => {
    const valid = registerSchema.safeParse({
      name: 'Ramesh Kumar',
      mobile: '9876543210',
      email: 'ramesh@example.com',
      password: 'Password123',
      confirmPassword: 'Password123',
      termsAccepted: true,
    });
    expect(valid.success).toBe(true);

    const mismatched = registerSchema.safeParse({
      name: 'Ramesh Kumar',
      mobile: '9876543210',
      email: 'ramesh@example.com',
      password: 'Password123',
      confirmPassword: 'DifferentPassword',
      termsAccepted: true,
    });
    expect(mismatched.success).toBe(false);

    const missingEmail = registerSchema.safeParse({
      name: 'Ramesh Kumar',
      mobile: '9876543210',
      email: '',
      password: 'Password123',
      confirmPassword: 'Password123',
      termsAccepted: true,
    });
    expect(missingEmail.success).toBe(false);

    const invalidMobile = registerSchema.safeParse({
      name: 'Ramesh Kumar',
      mobile: '12345',
      email: 'ramesh@example.com',
      password: 'Password123',
      confirmPassword: 'Password123',
      termsAccepted: true,
    });
    expect(invalidMobile.success).toBe(false);
  });

  test('completeProfileSchema validates Indian 10-digit mobile for new Google users', () => {
    expect(completeProfileSchema.safeParse({ mobile: '9876543210' }).success).toBe(true);
    expect(completeProfileSchema.safeParse({ mobile: '5123456789' }).success).toBe(false);
  });

  test('forgotPasswordSchema and resetPasswordSchema validate email-based reset', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'farmer@example.com' }).success).toBe(true);
    expect(forgotPasswordSchema.safeParse({ email: 'bad' }).success).toBe(false);
    expect(
      resetPasswordSchema.safeParse({ password: 'NewPass123', confirmPassword: 'NewPass123' })
        .success
    ).toBe(true);
    expect(
      resetPasswordSchema.safeParse({ password: 'NewPass123', confirmPassword: 'Other' }).success
    ).toBe(false);
  });

  test('authStore sets session, updates role, and clears state on logout', () => {
    useAuthStore.getState().setAuth(
      {
        id: 'usr_1',
        name: 'Ramesh Kumar',
        email: 'ramesh@example.com',
        mobile: '9876543210',
        authProvider: 'email',
      },
      'jwt_token_123'
    );

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().token).toBe('jwt_token_123');

    useAuthStore.getState().setRole('farmer');
    expect(useAuthStore.getState().selectedRole).toBe('farmer');
    expect(useAuthStore.getState().user?.role).toBe('farmer');

    useAuthStore.getState().logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().token).toBeNull();
  });
});
