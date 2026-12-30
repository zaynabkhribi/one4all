const mongoose = require('mongoose');

// Relation 1:N : un événement contient plusieurs ateliers
const workshopSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    speaker: { type: String, required: [true, "L'intervenant est obligatoire"] },
    startTime: { type: String, required: [true, "L'heure est obligatoire"] },
    room: { type: String, default: '' },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workshop', workshopSchema);