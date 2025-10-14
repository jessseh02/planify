const mongoose = require("mongoose");

const consultaSchema = new mongoose.Schema({
    veterinario: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Veterinario", 
        required: true 
    },
    pet: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Pet", 
        required: true 
    },
    dataHora: { 
        type: Date, 
        required: true 
    },
    valorAtendimento: { 
        type: Number, 
        required: true 
    },
    produtos: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "ItemProduto"
    }],
    valorTotal: { 
        type: Number, 
        required: true 
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Consulta", consultaSchema);