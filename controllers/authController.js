
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { generateToken, login: loginService } = require('../services/authService.js');

const cookieOptions = {
  expires: new Date(
    Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
  ),
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict'
};

exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email déjà utilisé' });
    }
    const user = await User.create({ username, email, password });
    const token = generateToken(user);
    res.cookie('jwt', token, cookieOptions);
    res.status(201).json({
      status: 'success',
      data: { user: { id: user._id, username: user.username, email: user.email, role: user.role } },
      token
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const token = await loginService(email, password);
    const user = await User.findOne({ email });
    res.cookie('jwt', token, cookieOptions);
    res.status(200).json({
      status: 'success',
      data: { user: { id: user._id, username: user.username, email: user.email, role: user.role } },
      token
    });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};