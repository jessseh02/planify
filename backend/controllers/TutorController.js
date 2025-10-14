const tutor = require("../schema/Tutor")

// Listar todos os tutores
exports.findAll = async (req, res) => {
    try {
        const tutores = await tutor.find();
        res.status(200).json(tutores);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

exports.createTutor = async (req, res) => {
    try{

        const t = await tutor.create(req.body);
        res.status(201).json(t);

    }catch(err){
        res.status(400).json({error: err.message});
    }
};

exports.updateTutor = async (req, res) => {
    try{
        const t = await tutor.findByIdAndUpdate(req.params.id, req.body, {new : true});
        res.status(200).json(t);
    }catch(err){
        res.status(400).json({error: err.message});
    }
};

// Deletar tutor
exports.deleteTutor = async (req, res) => {
    try {
        // Primeiro encontra o tutor para ter acesso aos pets associados
        const tutorToDelete = await tutor.findById(req.params.id);
        if (!tutorToDelete) {
            return res.status(404).json({ error: "Tutor não encontrado" });
        }

        // Deleta o tutor
        await tutor.findByIdAndDelete(req.params.id);
        
        res.status(200).json({ message: "Tutor deletado com sucesso" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Buscar tutor com seus pets pelo ID
exports.findTutorWithPets = async (req, res) => {
    try {
        const tutorWithPets = await tutor.findById(req.params.id).populate('pets');
        if (!tutorWithPets) {
            return res.status(404).json({ error: "Tutor não encontrado" });
        }
        res.status(200).json(tutorWithPets);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
}