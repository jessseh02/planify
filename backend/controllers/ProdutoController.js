const produto = require("../schema/Produto");

exports.createProduto = async (req, res) =>{
    try{
        const p = await produto.create(req.body);
        res.status(201).json(p);
    } catch(err){
    res.status(400).json({erro : err.message})
    }
} 