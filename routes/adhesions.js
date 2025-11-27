const express = require("express");
const router = express.Router();
const adhesionController = require("../controllers/adhesionController");

router.post("/", adhesionController.addAdhesion);
router.get("/", adhesionController.getAdhesions);
router.delete("/:id", adhesionController.deleteAdhesion);

module.exports = router;
