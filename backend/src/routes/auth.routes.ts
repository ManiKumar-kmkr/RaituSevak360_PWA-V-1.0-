import { Router } from 'express';
import authController from '../controllers/auth.controller';
import authMiddleware from '../middleware/auth.middleware';

const router = Router();

// Public Email & Password Authentication Endpoints
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// Public Google OAuth 2.0 Endpoints
router.get('/google/status', authController.googleStatus);
router.get('/google/start', authController.googleStart);
router.get('/google', authController.googleRedirect);
router.get('/google/callback', authController.googleCallback);
router.post('/google/exchange', authController.googleExchange);
router.post('/google', authController.googleTokenLogin);

// Protected Endpoints (Requires valid JWT Bearer token)
router.get('/me', authMiddleware, authController.getMe);
router.post('/complete-profile', authMiddleware, authController.completeProfile);
router.post('/role', authMiddleware, authController.updateRole);
router.post('/switch-role', authMiddleware, authController.switchRole);
router.post('/logout', authMiddleware, authController.logout);

export default router;
