import Template from "../models/Template.js";
import Scenario from "../models/Scenario.js";

// Створити шаблон
export const createTemplate = async (req, res) => {
  try {
    const data = { ...req.body };

    if (!data.category) data.category = null;
    if (typeof data.showInPopup === "undefined") data.showInPopup = false;
    if (!data.note) data.note = "";

    const template = await Template.create(data);
    res.status(201).json(template);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Отримати всі шаблони
export const getTemplates = async (req, res) => {
  try {
    const templates = await Template.find().populate("category");
    res.json(templates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Оновити шаблон
export const updateTemplate = async (req, res) => {
  try {
    const data = { ...req.body };
    if (!data.category) data.category = null;
    if (typeof data.showInPopup === "undefined") data.showInPopup = false;
    if (!data.note) data.note = "";

    const template = await Template.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!template) {
      return res.status(404).json({ error: "Шаблон не знайдено" });
    }

    res.json(template);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// Видалити шаблон
export const deleteTemplate = async (req, res) => {
  try {
    // Видаляємо шаблон з усіх сценаріїв
    await Scenario.updateMany(
      { templates: req.params.id },
      { $pull: { templates: req.params.id } }
    );

    const deleted = await Template.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Шаблон не знайдено" });
    }

    res.json({ message: "Шаблон видалено" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};