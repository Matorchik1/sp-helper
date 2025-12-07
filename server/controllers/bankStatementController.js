// controllers/bankStatementController.js
import BankStatement from "../models/BankStatement.js";

// CREATE
export const createBankStatement = async (req, res) => {
  try {
    const bankStatement = await BankStatement.create(req.body);
    res.status(201).json(bankStatement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ ALL
export const getBankStatements = async (req, res) => {
  try {
    const bankStatements = await BankStatement.find();
    res.json(bankStatements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ONE
export const getBankStatementById = async (req, res) => {
  try {
    const bankStatement = await BankStatement.findById(req.params.id);
    if (!bankStatement) return res.status(404).json({ error: "Не знайдено" });
    res.json(bankStatement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
export const updateBankStatement = async (req, res) => {
  try {
    const updated = await BankStatement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Не знайдено" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE
export const deleteBankStatement = async (req, res) => {
  try {
    const deleted = await BankStatement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Не знайдено" });
    res.json({ message: "Видалено" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
