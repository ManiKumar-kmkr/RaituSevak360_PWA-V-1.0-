import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import config from '../config/environment';

export type AuthProvider = 'email' | 'google';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  passwordHash?: string;
  authProvider: AuthProvider;
  googleId?: string;
  avatarUrl?: string;
  role?: string;
  language?: string;
  isVerified: boolean;
  createdAt: string;
}

export type PublicUserRecord = Omit<UserRecord, 'passwordHash'>;

interface GoogleHandoffRecord {
  userId: string;
  isNewUser: boolean;
  expiresAt: number;
}

interface PasswordResetRecord {
  userId: string;
  expiresAt: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[6-9][0-9]{9}$/;

const ALLOWED_ROLES = [
  'farmer',
  'seller',
  'expert',
  'student',
  'government',
  'govt',
];

function normalizeRole(role: string): string {
  return role === 'govt' ? 'government' : role;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

// ============================================================
// PASSWORD HASHING (scrypt + per-user random salt)
// ============================================================

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash?: string): boolean {
  if (!storedHash || !storedHash.includes(':')) {
    return false;
  }
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) {
    return false;
  }
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  const storedBuffer = Buffer.from(keyHex, 'hex');
  if (derivedBuffer.length !== storedBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(derivedBuffer, storedBuffer);
}

function sanitizeUser(user: UserRecord): PublicUserRecord {
  const publicUser: PublicUserRecord = {
    id: user.id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    authProvider: user.authProvider,
    googleId: user.googleId,
    avatarUrl: user.avatarUrl,
    role: user.role,
    language: user.language,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
  };
  return publicUser;
}

function generateToken(user: UserRecord): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.expiresIn as jwt.SignOptions['expiresIn'],
    }
  );
}

// ============================================================
// DEVELOPMENT IN-MEMORY STORAGE (Replace with MongoDB models)
// ============================================================

const usersStore = new Map<string, UserRecord>();
const googleHandoffStore = new Map<string, GoogleHandoffRecord>();
const passwordResetStore = new Map<string, PasswordResetRecord>();

function findUserByEmailSync(email: string): UserRecord | undefined {
  const target = normalizeEmail(email);
  for (const user of usersStore.values()) {
    if (normalizeEmail(user.email) === target) {
      return user;
    }
  }
  return undefined;
}

function findUserByMobileSync(mobile: string): UserRecord | undefined {
  const target = mobile.trim();
  for (const user of usersStore.values()) {
    if (user.mobile === target) {
      return user;
    }
  }
  return undefined;
}

function findUserByGoogleIdSync(googleId: string): UserRecord | undefined {
  for (const user of usersStore.values()) {
    if (user.googleId === googleId) {
      return user;
    }
  }
  return undefined;
}

function findOrCreateGoogleUser(profile: {
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
}): { user: UserRecord; isNewUser: boolean } {
  const cleanEmail = normalizeEmail(profile.email);
  const existing = findUserByGoogleIdSync(profile.googleId) || findUserByEmailSync(cleanEmail);

  if (existing) {
    existing.googleId = profile.googleId;
    existing.avatarUrl = profile.avatarUrl || existing.avatarUrl;
    existing.isVerified = true;
    if (!existing.name && profile.name) {
      existing.name = profile.name;
    }
    usersStore.set(existing.id, existing);
    return { user: existing, isNewUser: false };
  }

  const newUser: UserRecord = {
    id: `usr_${crypto.randomUUID()}`,
    name: profile.name?.trim() || cleanEmail.split('@')[0],
    email: cleanEmail,
    authProvider: 'google',
    googleId: profile.googleId,
    avatarUrl: profile.avatarUrl,
    role: undefined,
    language: 'en',
    isVerified: true,
    createdAt: new Date().toISOString(),
  };

  usersStore.set(newUser.id, newUser);
  return { user: newUser, isNewUser: true };
}

// ============================================================
// DEVELOPMENT-ONLY DEMO ACCOUNT SEEDING
// ============================================================

interface DemoAccountSeed {
  id: string;
  name: string;
  mobile: string;
  email: string;
  role: string;
}

const DEVELOPMENT_DEMO_ACCOUNTS: DemoAccountSeed[] = [
  {
    id: 'demo_farmer',
    name: 'Raju Reddy (Demo Farmer)',
    mobile: '9999999999',
    email: 'demo.farmer@example.test',
    role: 'farmer',
  },
  {
    id: 'demo_seller',
    name: 'Lakshmi Agro Store (Demo Seller)',
    mobile: '8888888888',
    email: 'demo.seller@example.test',
    role: 'seller',
  },
  {
    id: 'demo_expert',
    name: 'Dr. Kavitha Rao (Demo Expert)',
    mobile: '7777777777',
    email: 'demo.expert@example.test',
    role: 'expert',
  },
  {
    id: 'demo_student',
    name: 'Arjun Verma (Demo Student)',
    mobile: '6666666666',
    email: 'demo.student@example.test',
    role: 'student',
  },
  {
    id: 'demo_government',
    name: 'Suresh Babu (Demo Officer)',
    mobile: '5555555555',
    email: 'demo.government@example.test',
    role: 'government',
  },
];

export function isDemoAuthEnabled(): boolean {
  return config.env === 'development' && config.demoAuthEnabled;
}

function isSeededDemoMobile(mobile: string): boolean {
  return (
    isDemoAuthEnabled() &&
    DEVELOPMENT_DEMO_ACCOUNTS.some((account) => account.mobile === mobile)
  );
}

/**
 * Seeds development-only demo accounts into the in-memory store.
 * Strictly gated by NODE_ENV=development and DEMO_AUTH_ENABLED=true.
 * Idempotent: skips accounts that already exist without overwriting.
 */
export function seedDevelopmentDemoUsers(): PublicUserRecord[] {
  if (!isDemoAuthEnabled()) {
    return [];
  }

  const localDemoPassword = process.env.DEMO_USER_PASSWORD || 'Demo@123';
  const createdOrExisting: PublicUserRecord[] = [];
  let newlySeededCount = 0;

  for (const account of DEVELOPMENT_DEMO_ACCOUNTS) {
    const existing =
      usersStore.get(account.id) ||
      findUserByMobileSync(account.mobile) ||
      findUserByEmailSync(account.email);

    if (existing) {
      createdOrExisting.push(sanitizeUser(existing));
      continue;
    }

    const demoUser: UserRecord = {
      id: account.id,
      name: account.name,
      email: normalizeEmail(account.email),
      mobile: account.mobile,
      passwordHash: hashPassword(localDemoPassword),
      authProvider: 'email',
      role: normalizeRole(account.role),
      language: 'en',
      isVerified: true,
      createdAt: new Date().toISOString(),
    };

    usersStore.set(demoUser.id, demoUser);
    createdOrExisting.push(sanitizeUser(demoUser));
    newlySeededCount += 1;
  }

  if (newlySeededCount > 0) {
    console.log(
      `[AuthService] Seeded ${newlySeededCount} development demo accounts (DEMO_AUTH_ENABLED=true).`
    );
  }

  return createdOrExisting;
}

// Seed development demo accounts on module startup when enabled in development
seedDevelopmentDemoUsers();

// ============================================================
// AUTH SERVICE
// ============================================================

export const authService = {
  async register(data: {
    name: string;
    mobile: string;
    email: string;
    password: string;
    confirmPassword?: string;
    role?: string;
  }): Promise<{
    user: PublicUserRecord;
    token: string;
  }> {
    const name = data.name?.trim();
    const mobile = data.mobile?.trim();
    const email = data.email ? normalizeEmail(data.email) : '';
    const password = data.password || '';
    const confirmPassword = data.confirmPassword;

    if (!name || name.length < 2 || name.length > 70) {
      throw new Error('Full name must be between 2 and 70 characters.');
    }

    if (!mobile || !MOBILE_REGEX.test(mobile)) {
      throw new Error('Enter a valid 10-digit Indian mobile number.');
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new Error('Enter a valid email address.');
    }

    if (!password || password.length < 6) {
      throw new Error('Password must contain at least 6 characters.');
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }

    let role: string | undefined = undefined;
    if (data.role) {
      if (!ALLOWED_ROLES.includes(data.role)) {
        throw new Error('Invalid user role.');
      }
      role = normalizeRole(data.role);
    }

    if (findUserByEmailSync(email)) {
      throw new Error('An account with this email address already exists. Please sign in.');
    }

    if (findUserByMobileSync(mobile)) {
      throw new Error('An account with this mobile number already exists. Please sign in.');
    }

    const newUser: UserRecord = {
      id: `usr_${crypto.randomUUID()}`,
      name,
      email,
      mobile,
      passwordHash: hashPassword(password),
      authProvider: 'email',
      role,
      language: 'en',
      isVerified: true,
      createdAt: new Date().toISOString(),
    };

    usersStore.set(newUser.id, newUser);

    const token = generateToken(newUser);
    return {
      user: sanitizeUser(newUser),
      token,
    };
  },

  async login(
    mobile: string,
    password: string
  ): Promise<{
    user: PublicUserRecord;
    token: string;
  }> {
    const cleanMobile = mobile ? mobile.trim() : '';

    if (!cleanMobile || (!MOBILE_REGEX.test(cleanMobile) && !isSeededDemoMobile(cleanMobile))) {
      throw new Error('Enter a valid 10-digit Indian mobile number.');
    }

    if (!password) {
      throw new Error('Password is required.');
    }

    const user = findUserByMobileSync(cleanMobile);
    if (!user) {
      throw new Error('Invalid mobile number or password.');
    }

    if (user.authProvider === 'google' && !user.passwordHash) {
      throw new Error(
        'This account uses Google Sign-In. Please continue with Google or reset your password.'
      );
    }

    const isPasswordValid = verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new Error('Invalid mobile number or password.');
    }

    const token = generateToken(user);
    return {
      user: sanitizeUser(user),
      token,
    };
  },

  isGoogleOAuthConfigured(): boolean {
    return Boolean(config.google.clientId && config.google.clientSecret);
  },

  getGoogleAuthUrl(): string {
    if (!this.isGoogleOAuthConfigured()) {
      throw new Error(
        'Google OAuth is not configured on the server. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.'
      );
    }

    const state = jwt.sign(
      {
        purpose: 'google_oauth',
        nonce: crypto.randomBytes(16).toString('hex'),
      },
      config.jwt.secret,
      { expiresIn: '10m' }
    );

    const params = new URLSearchParams({
      client_id: config.google.clientId,
      redirect_uri: config.google.callbackUrl,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'online',
      prompt: 'select_account',
      state,
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  },

  async handleGoogleCallback(
    code: string,
    state: string
  ): Promise<{ handoffCode: string }> {
    if (!this.isGoogleOAuthConfigured()) {
      throw new Error('Google OAuth is not configured.');
    }

    if (!code || !state) {
      throw new Error('Missing Google authorization code or state.');
    }

    try {
      const decodedState = jwt.verify(state, config.jwt.secret) as { purpose?: string };
      if (decodedState.purpose !== 'google_oauth') {
        throw new Error('Invalid OAuth state.');
      }
    } catch {
      throw new Error('Invalid or expired OAuth state parameter.');
    }

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: config.google.clientId,
        client_secret: config.google.clientSecret,
        redirect_uri: config.google.callbackUrl,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenResponse.ok) {
      throw new Error('Failed to exchange Google authorization code.');
    }

    const tokenData = (await tokenResponse.json()) as {
      access_token?: string;
      id_token?: string;
    };

    if (!tokenData.access_token) {
      throw new Error('Google did not return an access token.');
    }

    const userInfoResponse = await fetch(
      'https://www.googleapis.com/oauth2/v3/userinfo',
      {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      }
    );

    if (!userInfoResponse.ok) {
      throw new Error('Failed to retrieve Google user profile.');
    }

    const profile = (await userInfoResponse.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };

    if (!profile.sub || !profile.email) {
      throw new Error('Google profile is missing required email or user ID.');
    }

    if (profile.email_verified === false) {
      throw new Error('Google account email is not verified.');
    }

    const { user, isNewUser } = findOrCreateGoogleUser({
      googleId: profile.sub,
      email: profile.email,
      name: profile.name || profile.email.split('@')[0],
      avatarUrl: profile.picture,
    });

    const handoffCode = crypto.randomBytes(24).toString('hex');
    googleHandoffStore.set(handoffCode, {
      userId: user.id,
      isNewUser,
      expiresAt: Date.now() + 2 * 60 * 1000,
    });

    return { handoffCode };
  },

  async authenticateGoogleIdToken(idToken: string): Promise<{
    user: PublicUserRecord;
    token: string;
    isNewUser: boolean;
  }> {
    if (!this.isGoogleOAuthConfigured()) {
      throw new Error(
        'Google OAuth is not configured on the server. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.'
      );
    }

    if (!idToken) {
      throw new Error('Google ID token is required.');
    }

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );

    if (!verifyRes.ok) {
      throw new Error('Invalid Google ID token.');
    }

    const tokenInfo = (await verifyRes.json()) as {
      aud?: string;
      sub?: string;
      email?: string;
      email_verified?: string;
      name?: string;
      picture?: string;
    };

    if (tokenInfo.aud !== config.google.clientId) {
      throw new Error('Google ID token audience mismatch.');
    }

    if (!tokenInfo.sub || !tokenInfo.email || tokenInfo.email_verified !== 'true') {
      throw new Error('Google account email is not verified.');
    }

    const { user, isNewUser } = findOrCreateGoogleUser({
      googleId: tokenInfo.sub,
      email: tokenInfo.email,
      name: tokenInfo.name || tokenInfo.email.split('@')[0],
      avatarUrl: tokenInfo.picture,
    });

    return {
      user: sanitizeUser(user),
      token: generateToken(user),
      isNewUser,
    };
  },

  async exchangeGoogleHandoff(handoffCode: string): Promise<{
    user: PublicUserRecord;
    token: string;
    isNewUser: boolean;
  }> {
    const cleanCode = handoffCode?.trim();
    if (!cleanCode) {
      throw new Error('Google authentication code is required.');
    }

    const record = googleHandoffStore.get(cleanCode);
    googleHandoffStore.delete(cleanCode);

    if (!record || Date.now() > record.expiresAt) {
      throw new Error('Google sign-in session expired. Please try again.');
    }

    const user = usersStore.get(record.userId);
    if (!user) {
      throw new Error('User account not found.');
    }

    return {
      user: sanitizeUser(user),
      token: generateToken(user),
      isNewUser: record.isNewUser,
    };
  },

  async completeProfile(
    userId: string,
    data: { mobile: string; name?: string }
  ): Promise<{ user: PublicUserRecord; token: string }> {
    const user = usersStore.get(userId);
    if (!user) {
      throw new Error('User not found. Please log in again.');
    }

    const cleanMobile = data.mobile?.trim();
    if (!cleanMobile || !MOBILE_REGEX.test(cleanMobile)) {
      throw new Error('Enter a valid 10-digit Indian mobile number.');
    }

    const existingWithMobile = findUserByMobileSync(cleanMobile);
    if (existingWithMobile && existingWithMobile.id !== user.id) {
      throw new Error('This mobile number is already linked to another account.');
    }

    user.mobile = cleanMobile;
    if (data.name && data.name.trim().length >= 2) {
      user.name = data.name.trim();
    }
    usersStore.set(user.id, user);

    return {
      user: sanitizeUser(user),
      token: generateToken(user),
    };
  },

  async requestPasswordReset(email: string): Promise<{ message: string; devResetToken?: string }> {
    const cleanEmail = email ? normalizeEmail(email) : '';
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      throw new Error('Enter a valid email address.');
    }

    const user = findUserByEmailSync(cleanEmail);
    let devResetToken: string | undefined;

    if (user) {
      const token = crypto.randomBytes(24).toString('hex');
      passwordResetStore.set(token, {
        userId: user.id,
        expiresAt: Date.now() + 15 * 60 * 1000,
      });

      if (config.env !== 'production') {
        devResetToken = token;
        console.log(
          `[AUTH SERVICE] Email password reset link for ${cleanEmail}: ${config.frontendUrl}/reset-password?token=${token}`
        );
      }
    }

    return {
      message:
        'If an account exists for that email address, password reset instructions have been sent.',
      ...(devResetToken ? { devResetToken } : {}),
    };
  },

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const cleanToken = token?.trim();
    if (!cleanToken) {
      throw new Error('Reset token is required.');
    }

    if (!newPassword || newPassword.length < 6) {
      throw new Error('Password must contain at least 6 characters.');
    }

    const record = passwordResetStore.get(cleanToken);
    if (!record || Date.now() > record.expiresAt) {
      passwordResetStore.delete(cleanToken);
      throw new Error('Reset link is invalid or has expired.');
    }

    const user = usersStore.get(record.userId);
    if (!user) {
      throw new Error('User account not found.');
    }

    user.passwordHash = hashPassword(newPassword);
    usersStore.set(user.id, user);
    passwordResetStore.delete(cleanToken);

    return {
      message: 'Password updated successfully. You can now sign in with your email.',
    };
  },

  async updateRole(
    userIdOrEmail: string,
    rawRole: string
  ): Promise<{ user: PublicUserRecord; token: string }> {
    if (!ALLOWED_ROLES.includes(rawRole)) {
      throw new Error(
        'Invalid role. Allowed roles are farmer, seller, expert, student, government.'
      );
    }

    const role = normalizeRole(rawRole);
    const user =
      (await this.findRawById(userIdOrEmail)) ||
      (await this.findRawByEmail(userIdOrEmail));

    if (!user) {
      throw new Error('User not found. Please log in again.');
    }

    if (user.role) {
      throw new Error('Role has already been set for this account. Use role switch if eligible.');
    }

    user.role = role;
    usersStore.set(user.id, user);

    return {
      user: sanitizeUser(user),
      token: generateToken(user),
    };
  },

  async switchRole(
    userIdOrEmail: string,
    rawTargetRole: string
  ): Promise<{ user: PublicUserRecord; token: string }> {
    if (!rawTargetRole) {
      throw new Error('Target role is required.');
    }

    const targetRole = normalizeRole(rawTargetRole);
    if (!ALLOWED_ROLES.includes(targetRole)) {
      throw new Error('Invalid target role.');
    }

    const user =
      (await this.findRawById(userIdOrEmail)) ||
      (await this.findRawByEmail(userIdOrEmail));

    if (!user) {
      throw new Error('User not found. Please log in again.');
    }

    const currentRole = user.role;
    if (!currentRole) {
      throw new Error('Initial role has not been set yet. Please select your role first.');
    }

    const isAllowedSwitch =
      (currentRole === 'farmer' && targetRole === 'seller') ||
      (currentRole === 'seller' && targetRole === 'farmer');

    if (!isAllowedSwitch) {
      throw new Error(
        'Role switching is only available between Farmer and Seller/Vendor.'
      );
    }

    user.role = targetRole;
    usersStore.set(user.id, user);

    return {
      user: sanitizeUser(user),
      token: generateToken(user),
    };
  },

  async findRawById(id: string): Promise<UserRecord | null> {
    if (!id) return null;
    return usersStore.get(id) || null;
  },

  async findRawByEmail(email: string): Promise<UserRecord | null> {
    if (!email) return null;
    return findUserByEmailSync(email) || null;
  },

  async findById(id: string): Promise<PublicUserRecord | null> {
    const user = await this.findRawById(id);
    return user ? sanitizeUser(user) : null;
  },

  async findByEmail(email: string): Promise<PublicUserRecord | null> {
    const user = await this.findRawByEmail(email);
    return user ? sanitizeUser(user) : null;
  },
};

export default authService;
