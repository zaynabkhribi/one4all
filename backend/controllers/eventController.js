const Event = require('../models/Event');
const Workshop = require('../models/Workshop');
const Review = require('../models/Review');
const MemberCard = require('../models/MemberCard');

// Champs que l'admin a le droit d'écrire (participants est exclu)
const FIELDS = ['title', 'description', 'type', 'date', 'location', 'imageUrl', 'capacity', 'club', 'trainer'];
const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));

const notFound = (res) => res.status(404).json({ message: 'Événement introuvable' });

// GET /api/events?type=workshop
async function getEvents(req, res) {
  const filter = {};
  if (typeof req.query.type === 'string' && req.query.type) filter.type = req.query.type;
  const events = await Event.find(filter).sort({ date: 1 });
  res.json(events);
}

// GET /api/events/:id : détail avec participants, ateliers et avis
async function getEvent(req, res) {
  const event = await Event.findById(req.params.id).populate('participants', 'name');
  if (!event) return notFound(res);

  const workshops = await Workshop.find({ event: event._id }).sort({ startTime: 1 });
  const reviews = await Review.find({ event: event._id }).populate('author', 'name').sort({ createdAt: -1 });
  res.json({ event, workshops, reviews });
}

async function createEvent(req, res) {
  const event = await Event.create(pickFields(req.body));
  res.status(201).json(event);
}

async function updateEvent(req, res) {
  const event = await Event.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!event) return notFound(res);
  res.json(event);
}

async function deleteEvent(req, res) {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) return notFound(res);
  await Workshop.deleteMany({ event: event._id });
  await Review.deleteMany({ event: event._id });
  res.json({ message: 'Événement supprimé' });
}

// POST /api/events/:id/register : le membre connecté s'inscrit
async function joinEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return notFound(res);
  const card = await MemberCard.findOne({ user: req.user._id });
  if (card?.status === 'suspendue') {
    return res.status(403).json({ message: 'Votre carte est suspendue, contactez un administrateur' });
  }
  if (event.participants.some((id) => id.equals(req.user._id))) {
    return res.status(409).json({ message: 'Vous êtes déjà inscrit' });
  }
  if (event.participants.length >= event.capacity) {
    return res.status(400).json({ message: 'Événement complet' });
  }
  event.participants.push(req.user._id);
  await event.save();
  res.status(201).json({ message: 'Inscription confirmée' });
}

// DELETE /api/events/:id/register
async function leaveEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return notFound(res);
  event.participants.pull(req.user._id);
  await event.save();
  res.json({ message: 'Inscription annulée' });
}

module.exports = { getEvents, getEvent, createEvent, updateEvent, deleteEvent, joinEvent, leaveEvent };
