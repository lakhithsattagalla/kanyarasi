const express = require('express');
const { register, verifyEmail, resendCode, login, googleLogin, getGoogleClientId, profile } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/verify-email', verifyEmail);
router.post('/resend-code', resendCode);
router.post('/login', login);
router.post('/google', googleLogin);
router.get('/google/client-id', getGoogleClientId);
router.get('/profile', authenticateToken, profile);

module.exports = router;
