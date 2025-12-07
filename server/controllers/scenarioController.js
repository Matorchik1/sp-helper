import Scenario from "../models/Scenario.js";

// Створити сценарій
export const createScenario = async (req, res) => {
  try {
    const { name, type, templates } = req.body;
    const scenario = await Scenario.create({ name, type, templates });
    res.status(201).json(scenario);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// Отримати всі сценарії
export const getScenarios = async (req, res) => {
  const scenarios = await Scenario.find().populate("templates");
  res.json(scenarios);
};

// Оновити сценарій
export const updateScenario = async (req, res) => {
  try {
    const { name, type, templates } = req.body;
    const scenario = await Scenario.findByIdAndUpdate(
      req.params.id,
      { name, type, templates },
      { new: true }
    );
    res.json(scenario);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Видалити сценарій
export const deleteScenario = async (req, res) => {
  try {
    await Scenario.findByIdAndDelete(req.params.id);
    res.json({ message: "Сценарій видалено" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
