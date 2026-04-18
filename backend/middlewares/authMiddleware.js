import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

export const protect = async (req, res, next) => {
  const token = req.cookies.jwt;

  if (token) {
    try {
      // 1. Verify Token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 2. Find User
      req.user = await User.findById(decoded.userId).select('-password');

      if (!req.user) {
        res.status(401);
        return next(new Error('Not authorized: Your account was not found (it may have been reset). Please log in again.'));
      }

      next();
    } catch (error) {
      console.error('Auth Middleware Error:', error.message);
      res.status(401);
      if (error.name === 'TokenExpiredError') {
        return next(new Error('Not authorized: Your session has expired. Please log in again.'));
      }
      return next(new Error('Not authorized: Session invalid or corrupt. Please log in again.'));
    }
  } else {
    res.status(401);
    next(new Error('Not authorized: No session token found. Please log in.'));
  }
};

export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Not authorized as an admin'));
  }
};
