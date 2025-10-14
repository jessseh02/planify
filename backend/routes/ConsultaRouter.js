const express = require("express");
const router = express.Router();
const consultaController = require("../controllers/ConsultaController");

// Rotas da Consulta
router.post("/", consultaController.createConsulta);
router.get("/veterinario/crv/:crv", consultaController.findByCRV);
router.get("/pet/nome/:nomePet", consultaController.findByPetName);
router.get("/detalhada/crv/:crv", consultaController.findDetailedByCRV);
router.put("/:id", consultaController.updateConsulta);

module.exports = router;