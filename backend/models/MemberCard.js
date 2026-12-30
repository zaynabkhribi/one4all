const mongoose = require('mongoose');

// Relation 1:1 : chaque membre possède une seule carte (user est unique)
const memberCardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    number: { type: String, required: true, unique: true },
    joinedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['active', 'suspendue'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MemberCard', memberCardSchema);