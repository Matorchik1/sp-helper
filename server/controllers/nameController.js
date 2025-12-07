const Name = require('../models/Name');

function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}


// Отримати кличний відмінок по імені (укр або рос)
exports.getVocative = async (req, res) => {
    try {
        const inputName = req.query.name;
        if (!inputName) return res.status(400).json({ error: 'Name is required' });

        let record = await Name.findOne({
            $or: [
                { ukName: { $regex: `^${inputName}$`, $options: "i" } },
                { ruVariants: { $elemMatch: { $regex: `^${inputName}$`, $options: "i" } } }
            ]
        });



        if (!record) {
            return res.status(404).json({ error: 'Name not found' });
        }

        res.json({ ukName: record.ukName, ukVocative: record.ukVocative });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.getNameByVariant = async (req, res) => {
    try {
        const name = req.params.name.trim().toLowerCase();
        const record = await Name.findOne({
            $or: [
                { ukName: { $regex: `^${name}$`, $options: "i" } },
                { ruVariants: { $regex: `^${name}$`, $options: "i" } }
            ]
        });

        if (!record) return res.status(404).json({ error: "Name not found" });

        res.json({ ukName: record.ukName, ukVocative: record.ukVocative });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};

// Додати нове ім'я
exports.addName = async (req, res) => {
    try {
        let { ukName, ukVocative, ruVariants } = req.body;
        if (!ukName || !ukVocative) return res.status(400).json({ error: 'ukName and ukVocative required' });

        // Форматуємо
        ukName = capitalize(ukName);
        ukVocative = capitalize(ukVocative);
        ruVariants = (ruVariants || []).map(r => capitalize(r));

        const name = new Name({ ukName, ukVocative, ruVariants });
        await name.save();
        res.status(201).json(name);
    } catch (err) {
        console.error(err);
        if (err.code === 11000) return res.status(409).json({ error: 'Name already exists' });
        res.status(500).json({ error: 'Server error' });
    }
};

// Оновити ім'я
exports.updateName = async (req, res) => {
    try {
        const { id } = req.params;
        let { ukName, ukVocative, ruVariants } = req.body;

        const record = await Name.findById(id);
        if (!record) return res.status(404).json({ error: 'Name not found' });

        if (ukName) record.ukName = capitalize(ukName);
        if (ukVocative) record.ukVocative = capitalize(ukVocative);
        if (ruVariants) record.ruVariants = ruVariants.map(r => capitalize(r));

        await record.save();
        res.json(record);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};


// Отримати всі імена
exports.getAllNames = async (req, res) => {
    try {
        const names = await Name.find().sort({ ukName: 1 });
        res.json(names);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

// Видалити ім'я
exports.deleteName = async (req, res) => {
    try {
        const { id } = req.params;
        const record = await Name.findByIdAndDelete(id);
        if (!record) return res.status(404).json({ error: 'Name not found' });

        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};
