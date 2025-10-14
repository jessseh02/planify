const express = require("express")

const router = express.Router();

const petController = require("../controllers/PetController")

router.get("/", petController.findAll);
router.post("/", petController.createPet);
router.get("/tutor/:tutorId", petController.getPetsByTutorId);
router.get("/:id", petController.getPetById);
router.put("/:id", petController.updatePet);
router.delete("/:id", petController.deletePet);

module.exports = router;
