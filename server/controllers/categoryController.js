import Category from "../models/Category.js";
import Template from "../models/Template.js";

// Створити категорію
export const createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Отримати всі категорії
export const getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

// Оновити категорію
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Видалити категорію
export const deleteCategory = async (req, res) => {
  try {
    // Перед видаленням категорії можна обнулити category у шаблонах
    await Template.updateMany({ category: req.params.id }, { $unset: { category: "" } });
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Категорія видалена" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
