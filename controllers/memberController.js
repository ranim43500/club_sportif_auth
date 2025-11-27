const Member = require("../models/member");

// Ajouter membre
exports.addMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    await member.save();
    res.status(201).json({ msg: "Membre ajouté", member });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

exports.getMemberById = async (req, res) => {
  try {
    const memberId = req.params.id;
    console.log("ID reçu :", memberId);

    // if (!memberId.match(/^[0-9a-fA-F]{24}$/)) {
    //   console.log("ID invalide");
    //   return res.status(400).json({ message: "ID invalide" });
    // }

    const member = await Member.findById(memberId);
    console.log("Member trouvé :", member);

    if (!member) {
      return res.status(404).json({ message: "Membre non trouvé" });
    }

    res.status(200).json(member);
  } catch (error) {
    console.error("Erreur getMemberById :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// Modifier membre
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!member) {
      return res.status(404).json({ msg: "Membre non trouvé" });
    }

    res.json({ msg: "Membre modifié", member });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

// Supprimer membre
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({ msg: "Membre non trouvé" });
    }

    res.json({ msg: "Membre supprimé" });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};
