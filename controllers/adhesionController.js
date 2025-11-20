const Adhesion = require("../models/Adhesion");

exports.getAdhesions = async (req, res) => {
  const adhesions = await Adhesion.find().populate("membre");
  res.json(adhesions);
};

exports.createAdhesion = async (req, res) => {
  const adhesion = new Adhesion(req.body);
  await adhesion.save();
  res.json({ message: "Adhésion enregistrée", adhesion });
};
