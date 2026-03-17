const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['client', 'worker'], default: 'client' },
  profilePicture: { type: String, default: '' },
  location: { type: String, default: '' },
  skills: [{ type: String }],
  bio: { type: String, default: '' },
  hourlyRate: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  socketId: { type: String, default: null } // Added socketId for chat
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
