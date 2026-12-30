const Review = require('../models/Review');
const Event = require('../models/Event');

// POST /api/reviews : réservé aux inscrits de l'événement
async function createReview(req, res) {
  const { rating, comment, event: eventId } = req.body || {};
  const event = await Event.findById(eventId);
  if (!event) return res.status(404).json({ message: 'Événement introuvable' });
  if (!event.participants.some((id) => id.equals(req.user._id))) {
    return res.status(403).json({ message: 'Inscrivez-vous à l’événement avant de donner un avis' });
  }
  if (await Review.findOne({ author: req.user._id, event: event._id })) {
    return res.status(409).json({ message: 'Vous avez déjà donné un avis' });
  }
  const review = await Review.create({ rating, comment, event: event._id, author: req.user._id });
  res.status(201).json(review);
}

// Retourne l'avis seulement si l'utilisateur en est l'auteur ou un admin
async function findOwnReview(req, res) {
  const review = await Review.findById(req.params.id);
  if (!review) {
    res.status(404).json({ message: 'Avis introuvable' });
    return null;
  }
  if (!review.author.equals(req.user._id) && req.user.role !== 'admin') {
    res.status(403).json({ message: 'Ce n’est pas votre avis' });
    return null;
  }
  return review;
}

async function updateReview(req, res) {
  const review = await findOwnReview(req, res);
  if (!review) return;
  const { rating, comment } = req.body || {};
  if (rating !== undefined) review.rating = rating;
  if (comment !== undefined) review.comment = comment;
  await review.save();
  res.json(review);
}

async function deleteReview(req, res) {
  const review = await findOwnReview(req, res);
  if (!review) return;
  await review.deleteOne();
  res.json({ message: 'Avis supprimé' });
}

module.exports = { createReview, updateReview, deleteReview };