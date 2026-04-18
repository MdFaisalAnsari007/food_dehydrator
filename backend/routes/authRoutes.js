import express from 'express';
import { signupUser, loginUser, logoutUser, getMe } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser); // Alternatively this could be protected, but standard practice is often public to clear cookie
router.get('/me', protect, getMe);

export default router;
