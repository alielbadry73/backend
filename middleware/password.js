const bcrypt = require('bcryptjs');

// Middleware to hash password before saving user
async function hashPassword(req, res, next) {
  if (!req.body.password) return res.status(400).json({ message: 'Password is required' });
  try {
    req.body.password = await bcrypt.hash(req.body.password, 10);
    next();
  } catch (err) {
    res.status(500).json({ message: 'Error hashing password' });
  }
}

module.exports = { hashPassword };
