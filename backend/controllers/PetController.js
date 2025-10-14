const pet = require("../schema/Pet")
const tutor = require("../schema/Tutor")

// Listar todos os pets
exports.findAll = async (req, res) => {
    try {
        const pets = await pet.find().populate('tutor');
        res.status(200).json(pets);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

exports.createPet = async (req, res) => {

    try{
        const p = await pet.create(req.body)
        await tutor.findByIdAndUpdate(p.tutor, {$push: {pets: p._id}})
        res.status(201).json(p);
    }catch(err){
        res.status(400).json({error: err.message})
    }
};

exports.getPetById = async (req, res) => {

    try{
         const p = await pet.findById(req.params.id).populate("tutor");
    if(!p){
        res.status(404).json({error: "Pet não encontrado"})
    }
        res.status(200).json(p);
    }catch(err){
        res.status(400).json({error: err.message})
    }
}

exports.deletePet = async (req, res) => {
    try {
        const p = await pet.findByIdAndDelete(req.params.id);
        if (!p) {
            return res.status(404).json({ error: "Pet não encontrado" });
        }
        await tutor.findByIdAndUpdate(p.tutor, { $pull: { pets: p._id } });
        res.status(200).json({ message: "Pet deletado com sucesso" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Atualizar Pet
exports.updatePet = async (req, res) => {
    try {
        const p = await pet.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate("tutor");
        if (!p) {
            return res.status(404).json({ error: "Pet não encontrado" });
        }
        res.status(200).json(p);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// Buscar Pets por ID do Tutor
exports.getPetsByTutorId = async (req, res) => {
    try {
        const pets = await pet.find({ tutor: req.params.tutorId })
            .populate('tutor', 'nome email');
        res.status(200).json(pets);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};


