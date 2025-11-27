const Adhesion = require("../models/Adhesion");

exports.addAdhesion = async (req, res) => {
  try {
    const adhesion = new Adhesion(req.body);
    await adhesion.save();
    res.json({ msg: "Adhésion ajoutée", adhesion });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

exports.getAdhesions = async (req, res) => {
  const adhesions = await Adhesion.find().populate("memberId");
  res.json(adhesions);
};

exports.deleteAdhesion = async (req, res) => {
  try {
    await Adhesion.findByIdAndDelete(req.params.id);
    res.json({ msg: "Adhésion supprimée" });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};
