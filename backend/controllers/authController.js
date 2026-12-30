const jwt = require('jsonwebtoken');
const User = require('../models/User');
const MemberCard = require('../models/MemberCard');

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role });

const createCardNumber = () =>
  `O4A-${new Date().getFullYear()}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 100)}`;

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ message: 'Email et mot de passe (6 caractères minimum) obligatoires' });
  }
  if (await User.findOne({ email: email.toLowerCase().trim() })) {
    return res.status(409).json({ message: 'Cet email est déjà utilisé' });
  }

  // Le rôle n'est jamais lu depuis la requête : impossible de s'inscrire comme admin
  const user = await User.create({ name, email, password });
  await MemberCard.create({ user: user._id, number: createCardNumber() });

  res.status(201).json({ token: signToken(user), user: publicUser(user) });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email et mot de passe obligatoires' });
  }
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
  }
  res.json({ token: signToken(user), user: publicUser(user) });
}

module.exports = { register, login, createCardNumber };