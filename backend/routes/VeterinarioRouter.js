const express = require("express");
const router = express.Router();
const veterinarioController = require("../controllers/VeterinarioController");

// Rotas do Veterinário
router.get("/", veterinarioController.findAll);
router.post("/", veterinarioController.createVeterinario);
router.get("/cpf/:cpf", veterinarioController.findByCPF);
router.get("/crv/:crv/consultas", veterinarioController.findByCRVWithConsultas);
router.put("/:id", veterinarioController.updateVeterinario);

module.exports = router;