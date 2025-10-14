const Consulta = require("../schema/Consulta");

// Salvar consulta
exports.createConsulta = async (req, res) => {
    try {
        const consulta = await Consulta.create(req.body);
        const consultaPopulada = await Consulta.findById(consulta._id)
            .populate('veterinario')
            .populate('pet')
            .populate('produtos');
        res.status(201).json(consultaPopulada);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// Buscar consulta pelo CRV do veterinário
exports.findByCRV = async (req, res) => {
    try {
        const consultas = await Consulta.find()
            .populate({
                path: 'veterinario',
                match: { crv: req.params.crv }
            })
            .populate('pet')
            .populate('produtos');

        const consultasFiltradas = consultas.filter(c => c.veterinario !== null);
        res.status(200).json(consultasFiltradas);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Buscar consulta pelo nome do Pet
exports.findByPetName = async (req, res) => {
    try {
        const consultas = await Consulta.find()
            .populate({
                path: 'pet',
                match: { nome: new RegExp(req.params.nomePet, 'i') }
            })
            .populate('veterinario')
            .populate('produtos');

        const consultasFiltradas = consultas.filter(c => c.pet !== null);
        res.status(200).json(consultasFiltradas);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Buscar consulta detalhada pelo CRV do veterinário
exports.findDetailedByCRV = async (req, res) => {
    try {
        const consultas = await Consulta.find()
            .populate({
                path: 'veterinario',
                match: { crv: req.params.crv }
            })
            .populate('pet')
            .populate('produtos')
            .sort({ dataHora: -1 });

        const consultasFiltradas = consultas.filter(c => c.veterinario !== null);
        res.status(200).json(consultasFiltradas);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

// Atualizar consulta
exports.updateConsulta = async (req, res) => {
    try {
        const consulta = await Consulta.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
        .populate('veterinario')
        .populate('pet')
        .populate('produtos');

        if (!consulta) {
            return res.status(404).json({ error: "Consulta não encontrada" });
        }
        res.status(200).json(consulta);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};