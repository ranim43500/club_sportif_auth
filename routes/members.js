const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");
const { getMembers, createMember } = require("../controllers/memberController");

router.get("/", auth, getMembers); // protégé
router.post("/", auth, createMember); // protégé

module.exports = router;
