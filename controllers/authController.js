const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const { sendVerificationEmail } = require('../utils/mailer');

const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, location } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      if (existingUser.isVerified) {
        return res.status(409).json({ message: 'Email already registered' });
      }

      // Update existing unverified user with new details
      const hashedPassword = await bcrypt.hash(password, 12);
      existingUser.name = name;
      existingUser.password = hashedPassword;
      existingUser.phone = phone;
      existingUser.location = location;

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      existingUser.verificationCode = code;
      existingUser.verificationExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

      await existingUser.save();
      await sendVerificationEmail(normalizedEmail, code);

      return res.status(200).json({
        message: 'Verification code sent to email',
        email: normalizedEmail,
        isVerified: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    const user = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      location,
      isVerified: false,
      verificationCode: code,
      verificationExpires: new Date(Date.now() + 15 * 60 * 1000), // 15 mins
    });

    await user.save();
    await sendVerificationEmail(normalizedEmail, code);

    res.status(201).json({
      message: 'Verification code sent to email',
      email: normalizedEmail,
      isVerified: false,
    });
  } catch (error) {
    next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) {
      return res.status(400).json({ message: 'Email and verification code are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'Email is already verified' });
    }

    if (user.verificationCode !== code) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    if (new Date() > user.verificationExpires) {
      return res.status(400).json({ message: 'Verification code has expired' });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationExpires = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
      },
    });
  } catch (error) {
    next(error);
  }
};

const resendCode = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'Email is already verified' });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.verificationCode = code;
    user.verificationExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    await user.save();

    await sendVerificationEmail(normalizedEmail, code);

    res.json({ message: 'Verification code resent successfully' });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.password && user.googleId) {
      return res.status(400).json({ message: 'Please log in with Google' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.isVerified) {
      // Re-send code if expired
      if (!user.verificationExpires || new Date() > user.verificationExpires) {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        user.verificationCode = code;
        user.verificationExpires = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();
        await sendVerificationEmail(normalizedEmail, code);
      }
      return res.status(403).json({
        message: 'Email not verified. A verification code has been sent to your email.',
        email: normalizedEmail,
        isVerified: false,
      });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    res.json({ token, user: { id: user._id, name: user.name, email: user.email, phone: user.phone, location: user.location } });
  } catch (error) {
    next(error);
  }
};

const googleLogin = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ message: 'Google ID Token is required' });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId || clientId === 'your_google_client_id') {
      return res.status(500).json({ message: 'Google OAuth Client ID is not configured on the server' });
    }

    const client = new OAuth2Client(clientId);
    const ticket = await client.verifyIdToken({
      idToken,
      audience: clientId,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name } = payload;

    if (!email) {
      return res.status(400).json({ message: 'Email address not provided by Google' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = await User.findOne({ $or: [{ googleId }, { email: normalizedEmail }] });

    if (user) {
      let detailsUpdated = false;
      if (!user.googleId) {
        user.googleId = googleId;
        detailsUpdated = true;
      }
      if (!user.isVerified) {
        user.isVerified = true;
        user.verificationCode = undefined;
        user.verificationExpires = undefined;
        detailsUpdated = true;
      }
      if (detailsUpdated) {
        await user.save();
      }
    } else {
      user = new User({
        name: name || email.split('@')[0],
        email: normalizedEmail,
        googleId,
        isVerified: true,
      });
      await user.save();
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getGoogleClientId = (req, res) => {
  res.json({ googleClientId: process.env.GOOGLE_CLIENT_ID || '' });
};

const profile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, verifyEmail, resendCode, login, googleLogin, getGoogleClientId, profile };
