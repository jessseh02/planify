const express = require("express");
const router = express.Router();

const produtoController = require("../controllers/ProdutoController")

router.post("/", produtoController.createProduto);
router.get("/:id", produtoController.produtoFindByID);
router.get("/", produtoController.produtoFindAll);
router.put("/:id", produtoController.updateProduto);
router.delete("/:id", produtoController.deleteProduto);

module.exports = router;