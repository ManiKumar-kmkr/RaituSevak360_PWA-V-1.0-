import authService, {
  hashPassword,
  verifyPassword,
  seedDevelopmentDemoUsers,
  isDemoAuthEnabled,
} from '../services/auth.service';
import config from '../config/environment';

describe('Backend Authentication Service (Email/Password + Google OAuth)', () => {
  const uniqueSuffix = Date.now().toString().slice(-6);
  const testMobile = `9876${uniqueSuffix}`;
  const testEmail = `farmer.${uniqueSuffix}@example.com`;
  const testPassword = 'SecurePass@2026';

  test('hashes passwords with scrypt and random salt (never plaintext)', () => {
    const hash1 = hashPassword(testPassword);
    const hash2 = hashPassword(testPassword);

    expect(hash1).not.toBe(testPassword);
    expect(hash1).toContain(':');
    expect(hash1).not.toBe(hash2);
    expect(verifyPassword(testPassword, hash1)).toBe(true);
    expect(verifyPassword('WrongPassword', hash1)).toBe(false);
  });

  test('registers a new user with name, mobile, email, and password without OTP', async () => {
    const result = await authService.register({
      name: 'Ramesh Kumar',
      mobile: testMobile,
      email: testEmail,
      password: testPassword,
      confirmPassword: testPassword,
    });

    expect(result.token).toBeTruthy();
    expect(result.user.email).toBe(testEmail.toLowerCase());
    expect(result.user.mobile).toBe(testMobile);
    expect(result.user.authProvider).toBe('email');
    expect((result.user as unknown as Record<string, unknown>).passwordHash).toBeUndefined();
    expect((result.user as unknown as Record<string, unknown>).password).toBeUndefined();
  });

  test('rejects invalid email and duplicate registration', async () => {
    await expect(
      authService.register({
        name: 'Bad Email',
        mobile: '9123456789',
        email: 'not-an-email',
        password: testPassword,
      })
    ).rejects.toThrow(/valid email/i);

    await expect(
      authService.register({
        name: 'Duplicate User',
        mobile: '9123456780',
        email: testEmail,
        password: testPassword,
      })
    ).rejects.toThrow(/already exists/i);

    await expect(
      authService.register({
        name: 'Duplicate Mobile',
        mobile: testMobile,
        email: `other.${uniqueSuffix}@example.com`,
        password: testPassword,
      })
    ).rejects.toThrow(/already exists/i);
  });

  test('authenticates existing user via mobile number and password and rejects wrong password', async () => {
    const loginResult = await authService.login(testMobile, testPassword);
    expect(loginResult.token).toBeTruthy();
    expect(loginResult.user.mobile).toBe(testMobile);
    expect(loginResult.user.email).toBe(testEmail.toLowerCase());

    await expect(authService.login(testMobile, 'WrongPass123')).rejects.toThrow(
      /invalid mobile number or password/i
    );

    await expect(authService.login('9111111111', testPassword)).rejects.toThrow(
      /invalid mobile number or password/i
    );

    await expect(authService.login('12345', testPassword)).rejects.toThrow(
      /valid 10-digit/i
    );
  });

  test('supports initial role selection and Farmer <-> Seller switching only', async () => {
    const loginResult = await authService.login(testMobile, testPassword);
    const userId = loginResult.user.id;

    const updated = await authService.updateRole(userId, 'farmer');
    expect(updated.user.role).toBe('farmer');
    expect(updated.token).toBeTruthy();

    await expect(authService.updateRole(userId, 'seller')).rejects.toThrow(
      /already been set/i
    );

    const switched = await authService.switchRole(userId, 'seller');
    expect(switched.user.role).toBe('seller');

    await expect(authService.switchRole(userId, 'expert')).rejects.toThrow(
      /only available between Farmer and Seller/i
    );
  });

  test('supports email-based password reset without mobile OTP', async () => {
    const resetReq = await authService.requestPasswordReset(testEmail);
    expect(resetReq.message).toBeTruthy();
    expect(resetReq.devResetToken).toBeTruthy();

    const newPassword = 'UpdatedPass@2026';
    await authService.resetPassword(resetReq.devResetToken!, newPassword);

    await expect(authService.login(testMobile, testPassword)).rejects.toThrow(
      /invalid mobile number or password/i
    );
    const loggedIn = await authService.login(testMobile, newPassword);
    expect(loggedIn.user.email).toBe(testEmail.toLowerCase());
  });

  test('requires configured Google OAuth credentials and supports Google OAuth flow when configured', async () => {
    const prevId = config.google.clientId;
    const prevSecret = config.google.clientSecret;
    const origFetch = global.fetch;

    try {
      config.google.clientId = '';
      config.google.clientSecret = '';
      expect(authService.isGoogleOAuthConfigured()).toBe(false);
      expect(() => authService.getGoogleAuthUrl()).toThrow(/not configured/i);

      config.google.clientId = 'test-google-client-id.apps.googleusercontent.com';
      config.google.clientSecret = 'test-google-client-secret';
      expect(authService.isGoogleOAuthConfigured()).toBe(true);

      const authUrl = authService.getGoogleAuthUrl();
      const parsed = new URL(authUrl);
      expect(parsed.origin).toBe('https://accounts.google.com');
      expect(parsed.searchParams.get('client_id')).toBe(config.google.clientId);
      const state = parsed.searchParams.get('state')!;
      expect(state).toBeTruthy();

      const googleEmail = `google.user.${uniqueSuffix}@gmail.com`;
      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ access_token: 'mock-google-access-token' }),
        } as Response)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            sub: `google_sub_${uniqueSuffix}`,
            email: googleEmail,
            email_verified: true,
            name: 'Google Farmer',
          }),
        } as Response);

      // 1. New Google user sign-in
      const { handoffCode } = await authService.handleGoogleCallback('auth-code-123', state);
      const firstExchange = await authService.exchangeGoogleHandoff(handoffCode);
      expect(firstExchange.isNewUser).toBe(true);
      expect(firstExchange.user.authProvider).toBe('google');
      expect(firstExchange.user.mobile).toBeUndefined();
      expect(firstExchange.user.role).toBeUndefined();

      // 2. Complete profile (adds mobile without OTP) & select role
      const googleMobile = `9765${uniqueSuffix}`;
      const completed = await authService.completeProfile(firstExchange.user.id, {
        mobile: googleMobile,
      });
      expect(completed.user.mobile).toBe(googleMobile);
      const withRole = await authService.updateRole(firstExchange.user.id, 'farmer');
      expect(withRole.user.role).toBe('farmer');

      // 3. Returning existing Google user login
      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ access_token: 'mock-google-access-token-2' }),
        } as Response)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            sub: `google_sub_${uniqueSuffix}`,
            email: googleEmail,
            email_verified: true,
            name: 'Google Farmer',
          }),
        } as Response);

      const secondAuthUrl = new URL(authService.getGoogleAuthUrl());
      const secondCallback = await authService.handleGoogleCallback(
        'auth-code-456',
        secondAuthUrl.searchParams.get('state')!
      );
      const returningExchange = await authService.exchangeGoogleHandoff(
        secondCallback.handoffCode
      );
      expect(returningExchange.isNewUser).toBe(false);
      expect(returningExchange.user.mobile).toBe(googleMobile);
      expect(returningExchange.user.role).toBe('farmer');
    } finally {
      config.google.clientId = prevId;
      config.google.clientSecret = prevSecret;
      global.fetch = origFetch;
    }
  });

  test('disables demo seeding in production or when DEMO_AUTH_ENABLED is false', async () => {
    const prevEnv = config.env;
    const prevDemoEnabled = config.demoAuthEnabled;

    try {
      config.env = 'production';
      config.demoAuthEnabled = true;
      expect(isDemoAuthEnabled()).toBe(false);
      expect(seedDevelopmentDemoUsers()).toEqual([]);

      await expect(authService.login('5555555555', 'Demo@123')).rejects.toThrow(
        /valid 10-digit/i
      );

      config.env = 'development';
      config.demoAuthEnabled = false;
      expect(isDemoAuthEnabled()).toBe(false);
      expect(seedDevelopmentDemoUsers()).toEqual([]);
    } finally {
      config.env = prevEnv;
      config.demoAuthEnabled = prevDemoEnabled;
    }
  });

  test('seeds development demo accounts idempotently and authenticates all 5 roles', async () => {
    const prevEnv = config.env;
    const prevDemoEnabled = config.demoAuthEnabled;

    try {
      config.env = 'development';
      config.demoAuthEnabled = true;
      expect(isDemoAuthEnabled()).toBe(true);

      const seeded = seedDevelopmentDemoUsers();
      expect(seeded).toHaveLength(5);

      const expectedAccounts = [
        { mobile: '9999999999', role: 'farmer', email: 'demo.farmer@example.test' },
        { mobile: '8888888888', role: 'seller', email: 'demo.seller@example.test' },
        { mobile: '7777777777', role: 'expert', email: 'demo.expert@example.test' },
        { mobile: '6666666666', role: 'student', email: 'demo.student@example.test' },
        { mobile: '5555555555', role: 'government', email: 'demo.government@example.test' },
      ];

      for (const account of expectedAccounts) {
        const result = await authService.login(account.mobile, 'Demo@123');
        expect(result.token).toBeTruthy();
        expect(result.user.role).toBe(account.role);
        expect(result.user.email).toBe(account.email);
        expect((result.user as unknown as Record<string, unknown>).passwordHash).toBeUndefined();
      }

      // Rejects invalid password & non-demo 5-prefixed mobile numbers
      await expect(authService.login('9999999999', 'WrongPass123')).rejects.toThrow(
        /invalid mobile number or password/i
      );
      await expect(authService.login('5123456789', 'Demo@123')).rejects.toThrow(
        /valid 10-digit/i
      );

      // Supports Farmer <-> Seller role switching; blocks switching for Expert/Student/Government
      const farmerSession = await authService.login('9999999999', 'Demo@123');
      const toSeller = await authService.switchRole(farmerSession.user.id, 'seller');
      expect(toSeller.user.role).toBe('seller');

      // Repeated seeding does not overwrite existing modified role/record or duplicate users
      const reseeded = seedDevelopmentDemoUsers();
      expect(reseeded).toHaveLength(5);
      const afterReseedFarmer = await authService.login('9999999999', 'Demo@123');
      expect(afterReseedFarmer.user.id).toBe(farmerSession.user.id);
      expect(afterReseedFarmer.user.role).toBe('seller');

      const expertSession = await authService.login('7777777777', 'Demo@123');
      await expect(authService.switchRole(expertSession.user.id, 'farmer')).rejects.toThrow(
        /only available between Farmer and Seller/i
      );
    } finally {
      config.env = prevEnv;
      config.demoAuthEnabled = prevDemoEnabled;
    }
  });
});
