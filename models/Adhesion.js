const mongoose = require("mongoose");

const AdhesionSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member",
    required: true
  },
  plan: { type: String, required: true },   // mensuel / trimestriel / annuel
  price: { type: Number, required: true },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date, required: true }
});

module.exports = mongoose.model("Adhesion", AdhesionSchema);
