// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: false },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true, default: 'member' }
}, {
  timestamps: true
});

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
