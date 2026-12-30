const Workshop = require('../models/Workshop');
const Event = require('../models/Event');

// GET /api/workshops
async function getWorkshops(req, res) {
  const workshops = await Workshop.find().populate('event', 'title date');
  res.json(workshops);
}

// POST /api/workshops
async function createWorkshop(req, res) {
  const { title, speaker, startTime, room, event } = req.body || {};
  if (!(await Event.findById(event))) {
    return res.status(404).json({ message: 'Événement introuvable' });
  }
  const workshop = await Workshop.create({ title, speaker, startTime, room, event });
  res.status(201).json(workshop);
}

// PUT /api/workshops/:id
async function updateWorkshop(req, res) {
  const { title, speaker, startTime, room } = req.body || {};
  const workshop = await Workshop.findById(req.params.id);
  if (!workshop) return res.status(404).json({ message: 'Atelier introuvable' });
  Object.entries({ title, speaker, startTime, room }).forEach(([key, value]) => {
    if (value !== undefined) workshop[key] = value;
  });
  await workshop.save();
  res.json(workshop);
}

// DELETE /api/workshops/:id
async function deleteWorkshop(req, res) {
  const workshop = await Workshop.findByIdAndDelete(req.params.id);
  if (!workshop) return res.status(404).json({ message: 'Atelier introuvable' });
  res.json({ message: 'Atelier supprimé' });
}

module.exports = { getWorkshops, createWorkshop, updateWorkshop, deleteWorkshop };