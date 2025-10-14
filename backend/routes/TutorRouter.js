const express = require("express")
const router = express.Router();

const tutorController = require("../controllers/TutorController");

router.post("/", tutorController.createTutor);
router.get("/", tutorController.findAll);

router.put("/:id", tutorController.updateTutor);
router.get("/:id/pets", tutorController.findTutorWithPets);
router.delete("/:id", tutorController.deleteTutor);

module.exports = router;