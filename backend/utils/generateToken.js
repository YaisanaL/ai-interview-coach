import jwt from 'jsonwebtoken';
import env from '../config/env.js';

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
};

export const setTokenCookie = (res, token) => {
  const cookieExpiresMs = env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000;

  res.cookie('token', token, {
    expires: new Date(Date.now() + cookieExpiresMs),
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
  });
};
