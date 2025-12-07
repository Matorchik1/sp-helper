// server/controllers/highlightWordController.js
import HighlightWord from "../models/HighlightWord.js";

// получить все слова
export const getAllWords = async (req, res) => {
  try {
    const words = await HighlightWord.find();
    res.json(words);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при получении слов" });
  }
};

// добавить новое слово
export const createWord = async (req, res) => {
  try {
    const { word, color } = req.body;
    const newWord = new HighlightWord({ word, color });
    await newWord.save();
    res.status(201).json(newWord);
  } catch (err) {
    res.status(400).json({ error: "Не удалось добавить слово", details: err.message });
  }
};

// обновить слово
export const updateWord = async (req, res) => {
  try {
    const { id } = req.params;
    const { word, color } = req.body;

    const updatedWord = await HighlightWord.findByIdAndUpdate(
      id,
      { word, color },
      { new: true, runValidators: true }
    );

    if (!updatedWord) return res.status(404).json({ error: "Слово не найдено" });

    res.json(updatedWord);
  } catch (err) {
    res.status(400).json({ error: "Ошибка при обновлении слова", details: err.message });
  }
};

// удалить слово
export const deleteWord = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedWord = await HighlightWord.findByIdAndDelete(id);

    if (!deletedWord) return res.status(404).json({ error: "Слово не найдено" });

    res.json({ success: true, message: "Слово удалено" });
  } catch (err) {
    res.status(500).json({ error: "Ошибка при удалении слова" });
  }
};
