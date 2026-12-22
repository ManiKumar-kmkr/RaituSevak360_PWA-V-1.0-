import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env if present
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

const env = process.env.NODE_ENV || 'development';
const backendPort = parseInt(process.env.PORT || '5000', 10);

const jwtSecret =
  process.env.JWT_SECRET ||
  (env === 'production'
    ? ''
    : 'raitusevak360-dev-only-jwt-secret');

if (env === 'production' && !jwtSecret) {
  throw new Error('JWT_SECRET environment variable must be set in production.');
}

export const config = {
  env,
  port: backendPort,
  frontendUrl: process.env.FRONTEND_API_URL || 'http://localhost:3000',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/raitusevak360',
  jwt: {
    secret: jwtSecret,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  cors: {
    origin: process.env.FRONTEND_API_URL || '*',
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackUrl:
      process.env.GOOGLE_CALLBACK_URL ||
      `http://localhost:${backendPort}/api/auth/google/callback`,
  },
  aiApiUrl: process.env.AI_API_URL || 'http://localhost:8000/api/v1',
  demoAuthEnabled: process.env.DEMO_AUTH_ENABLED === 'true',
};

export default config;
