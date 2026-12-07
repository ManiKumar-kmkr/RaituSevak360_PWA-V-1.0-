import { Request, Response } from 'express';
import config from '../config/environment';
import authService from '../services/auth.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, mobile, email, password, confirmPassword, role } = req.body;

      if (!name || !mobile || !email || !password) {
        res.status(400).json({
          success: false,
          message: 'Full name, mobile number, email address, and password are required.',
        });
        return;
      }

      const result = await authService.register({
        name,
        mobile,
        email,
        password,
        confirmPassword,
        role,
      });

      res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        user: result.user,
        token: result.token,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed.';
      const status = msg.includes('already exists') ? 409 : 400;
      res.status(status).json({ success: false, message: msg });
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { mobile, password } = req.body;

      if (!mobile || !password) {
        res.status(400).json({
          success: false,
          message: 'Mobile number and password are required.',
        });
        return;
      }

      const result = await authService.login(mobile, password);

      res.status(200).json({
        success: true,
        message: 'Signed in successfully.',
        user: result.user,
        token: result.token,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign in failed.';
      const isValidation =
        msg.includes('Enter a valid 10-digit') || msg.includes('required');
      res.status(isValidation ? 400 : 401).json({ success: false, message: msg });
    }
  },

  async googleStatus(_req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      configured: authService.isGoogleOAuthConfigured(),
    });
  },

  async googleStart(_req: Request, res: Response): Promise<void> {
    try {
      const authUrl = authService.getGoogleAuthUrl();
      res.status(200).json({
        success: true,
        authUrl,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Google OAuth is not configured.';
      res.status(503).json({
        success: false,
        message: msg,
      });
    }
  },

  async googleRedirect(_req: Request, res: Response): Promise<void> {
    try {
      const authUrl = authService.getGoogleAuthUrl();
      res.redirect(302, authUrl);
    } catch {
      res.redirect(302, `${config.frontendUrl}/login?error=google_not_configured`);
    }
  },

  async googleCallback(req: Request, res: Response): Promise<void> {
    const errorParam = req.query.error as string | undefined;
    if (errorParam) {
      res.redirect(302, `${config.frontendUrl}/login?error=google_cancelled`);
      return;
    }

    const code = req.query.code as string | undefined;
    const state = req.query.state as string | undefined;

    try {
      const { handoffCode } = await authService.handleGoogleCallback(
        code || '',
        state || ''
      );
      res.redirect(
        302,
        `${config.frontendUrl}/google-callback?code=${encodeURIComponent(handoffCode)}`
      );
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Google authentication failed.';
      res.redirect(
        302,
        `${config.frontendUrl}/login?error=${encodeURIComponent(msg)}`
      );
    }
  },

  async googleExchange(req: Request, res: Response): Promise<void> {
    try {
      const { code } = req.body;
      const result = await authService.exchangeGoogleHandoff(code);
      res.status(200).json({
        success: true,
        message: 'Google authentication successful.',
        user: result.user,
        token: result.token,
        isNewUser: result.isNewUser,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to complete Google sign-in.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async googleTokenLogin(req: Request, res: Response): Promise<void> {
    try {
      const { idToken } = req.body;
      const result = await authService.authenticateGoogleIdToken(idToken);
      res.status(200).json({
        success: true,
        message: 'Google authentication successful.',
        user: result.user,
        token: result.token,
        isNewUser: result.isNewUser,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Google authentication failed.';
      const status = msg.includes('not configured') ? 503 : 401;
      res.status(status).json({ success: false, message: msg });
    }
  },

  async completeProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Authentication required.',
        });
        return;
      }

      const { mobile, name } = req.body;
      if (!mobile) {
        res.status(400).json({
          success: false,
          message: 'Mobile number is required.',
        });
        return;
      }

      const result = await authService.completeProfile(userId, { mobile, name });
      res.status(200).json({
        success: true,
        message: 'Profile updated successfully.',
        data: result.user,
        token: result.token,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to update profile.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async forgotPassword(req: Request, res: Response): Promise<void> {
    try {
      const { email } = req.body;
      if (!email) {
        res.status(400).json({
          success: false,
          message: 'Email address is required.',
        });
        return;
      }

      const result = await authService.requestPasswordReset(email);
      res.status(200).json({
        success: true,
        message: result.message,
        ...(result.devResetToken ? { devResetToken: result.devResetToken } : {}),
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to process password reset.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async resetPassword(req: Request, res: Response): Promise<void> {
    try {
      const { token, password } = req.body;
      if (!token || !password) {
        res.status(400).json({
          success: false,
          message: 'Reset token and new password are required.',
        });
        return;
      }

      const result = await authService.resetPassword(token, password);
      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to reset password.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async updateRole(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { role } = req.body;
      const userPayload = req.user;

      if (!userPayload?.id && !userPayload?.email) {
        res.status(401).json({
          success: false,
          message: 'Authentication required. Token missing or invalid.',
        });
        return;
      }

      if (!role) {
        res.status(400).json({
          success: false,
          message: 'Role is required.',
        });
        return;
      }

      const identifier = userPayload.id || userPayload.email || '';
      const result = await authService.updateRole(identifier, role);

      res.status(200).json({
        success: true,
        message: 'Role updated successfully.',
        data: result.user,
        token: result.token,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update role.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async switchRole(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { role } = req.body;
      const userPayload = req.user;

      if (!userPayload?.id && !userPayload?.email) {
        res.status(401).json({
          success: false,
          message: 'Authentication required. Token missing or invalid.',
        });
        return;
      }

      if (!role) {
        res.status(400).json({
          success: false,
          message: 'Target role is required.',
        });
        return;
      }

      const identifier = userPayload.id || userPayload.email || '';
      const result = await authService.switchRole(identifier, role);

      res.status(200).json({
        success: true,
        message: 'Role switched successfully.',
        data: result.user,
        token: result.token,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to switch role.';
      res.status(400).json({ success: false, message: msg });
    }
  },

  async getMe(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const userPayload = req.user;

      if (!userPayload?.id && !userPayload?.email) {
        res.status(401).json({
          success: false,
          message: 'Authentication required.',
        });
        return;
      }

      let user = await authService.findById(userPayload.id);
      if (!user && userPayload.email) {
        user = await authService.findByEmail(userPayload.email);
      }

      if (!user) {
        res.status(404).json({
          success: false,
          message: 'User profile not found.',
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to fetch user profile.';
      res.status(500).json({ success: false, message: msg });
    }
  },

  async logout(_req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  },
};

export default authController;
