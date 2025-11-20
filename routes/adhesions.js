const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");
const { getAdhesions, createAdhesion } = require("../controllers/adhesionController");

router.get("/", auth, getAdhesions);
router.post("/", auth, createAdhesion);

module.exports = router;
