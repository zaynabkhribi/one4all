const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Sentinelle : vérifie l'en-tête "Authorization: Bearer <token>"
async function protect(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Accès refusé : jeton manquant' });
  }

  let payload;
  try {
    payload = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Jeton invalide ou expiré' });
  }

  const user = await User.findById(payload.id);
  if (!user) return res.status(401).json({ message: 'Utilisateur introuvable' });

  req.user = user;
  next();
}

// Contrôle d'accès par rôle (RBAC)
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Accès interdit pour votre rôle' });
    }
    next();
  };
}

module.exports = { protect, authorize };