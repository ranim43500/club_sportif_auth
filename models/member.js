const mongoose = require("mongoose");

const MemberSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  telephone: String,
  date_inscription: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Member", MemberSchema);
