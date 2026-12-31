const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    description: { type: String, required: [true, 'La description est obligatoire'] },
    type: { type: String, enum: ['workshop', 'bootcamp', 'congres', 'autre'], default: 'workshop' },
    date: { type: Date, required: [true, 'La date est obligatoire'] },
    location: { type: String, required: [true, 'Le lieu est obligatoire'] },
    imageUrl: { type: String, default: '' },
    club: { type: String, default: '', trim: true }, // ex : IEEE, ACM, Microsoft
    trainer: { type: String, default: '', trim: true }, // formateur
    capacity: { type: Number, default: 50, min: [1, 'La capacité minimale est 1'] },
    // Relation N:N : un événement a plusieurs membres, un membre a plusieurs événements
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
