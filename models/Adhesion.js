const mongoose = require("mongoose");

const AdhesionSchema = new mongoose.Schema({
  membre: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
  type: { type: String, required: true }, // annuelle / mensuelle
  montant: Number,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Adhesion", AdhesionSchema);
