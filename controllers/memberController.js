const Member = require("../models/Member");

exports.getMembers = async (req, res) => {
  const members = await Member.find();
  res.json(members);
};

exports.createMember = async (req, res) => {
  const member = new Member(req.body);
  await member.save();
  res.json({ message: "Membre ajouté", member });
};
