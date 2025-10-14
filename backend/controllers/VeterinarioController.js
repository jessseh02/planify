const Veterinario = require("../schema/Veterinario");
const Consulta = require("../schema/Consulta");

// Salvar veterinário
exports.createVeterinario = async (req, res) => {
    try {
        const veterinario = await Veterinario.create(req.body);
        res.status(201).json(veterinario);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// Buscar veterinário pelo CPF
exports.findByCPF = async (req, res) => {
    try {
        const veterinario = await Veterinario.findOne({ cpf: req.params.cpf });
        if (!veterinario) {
            return res.status(404).json({ error: "Veterinário não encontrado" });
        }
        res.status(200).json(veterinario);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Buscar veterinário com consultas por CRV
exports.findByCRVWithConsultas = async (req, res) => {
    try {
        const veterinario = await Veterinario.findOne({ crv: req.params.crv });
        if (!veterinario) {
            return res.status(404).json({ error: "Veterinário não encontrado" });
        }

        const consultas = await Consulta.find({ veterinario: veterinario._id })
            .sort({ dataHora: -1 }) // Ordena da mais recente para mais antiga
            .populate('pet')
            .populate('produtos');

        res.status(200).json({
            veterinario,
            consultas
        });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Listar todos os veterinários
exports.findAll = async (req, res) => {
    try {
        const veterinarios = await Veterinario.find();
        res.status(200).json(veterinarios);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Atualizar Veterinário
exports.updateVeterinario = async (req, res) => {
    try {
        const veterinario = await Veterinario.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!veterinario) {
            return res.status(404).json({ error: "Veterinário não encontrado" });
        }
        res.status(200).json(veterinario);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};