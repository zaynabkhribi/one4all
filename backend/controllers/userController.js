const User = require('../models/User');
const MemberCard = require('../models/MemberCard');
const Event = require('../models/Event');
const Review = require('../models/Review');

// GET /api/users/me : profil, carte et événements du membre connecté
async function getMyProfile(req, res) {
  const card = await MemberCard.findOne({ user: req.user._id });
  const events = await Event.find({ participants: req.user._id }).sort({ date: 1 });
  res.json({ user: req.user, card, events });
}

// PUT /api/users/me
async function updateMyProfile(req, res) {
  const { name, password } = req.body || {};
  if (name) req.user.name = name;
  if (password) req.user.password = password;
  await req.user.save(); // save() déclenche le hachage
  const { _id, email, role } = req.user;
  res.json({ _id, name: req.user.name, email, role });
}

// GET /api/users (admin) : cartes de membres avec leur utilisateur
async function getMembers(req, res) {
  const cards = await MemberCard.find().populate('user', 'name email role').sort({ createdAt: -1 });
  res.json(cards);
}

// PUT /api/users/:id (admin) : rôle et statut de la carte
async function updateMember(req, res) {
  const { role, status } = req.body || {};
  if (req.params.id === req.user.id) {
    return res.status(400).json({ message: 'Vous ne pouvez pas modifier votre propre compte ici' });
  }
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Membre introuvable' });

  if (role) {
    user.role = role;
    await user.save();
  }
  if (status) {
    await MemberCard.findOneAndUpdate({ user: user._id }, { status }, { runValidators: true });
  }
  res.json({ message: 'Membre mis à jour' });
}

// DELETE /api/users/:id (admin)
async function deleteMember(req, res) {
  if (req.params.id === req.user.id) {
    return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
  }
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Membre introuvable' });
  await user.deleteOne();

  await MemberCard.deleteOne({ user: user._id });
  await Review.deleteMany({ author: user._id });
  await Event.updateMany({ participants: user._id }, { $pull: { participants: user._id } });
  res.json({ message: 'Membre supprimé' });
}

module.exports = { getMyProfile, updateMyProfile, getMembers, updateMember, deleteMember };