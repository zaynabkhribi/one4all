const mongoose = require('mongoose');

// Interaction : avis d'un membre sur un événement
const reviewSchema = new mongoose.Schema(
  {
    rating: { type: Number, required: [true, 'La note est obligatoire'], min: 1, max: 5 },
    comment: { type: String, default: '', maxlength: 500 },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  },
  { timestamps: true }
);

// Un seul avis par membre et par événement
reviewSchema.index({ author: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);