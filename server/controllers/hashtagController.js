import Hashtag from "../models/Hashtag.js";

// Створити хештег
export const createHashtag = async (req, res) => {
  try {
    const data = { ...req.body };
    if (!data.displayName) data.displayName = data.hashtag.replace(/^#/, "");
    const tag = await Hashtag.create(data);

    res.status(201).json(tag);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Отримати всі хештеги
export const getHashtags = async (req, res) => {
  try {
    const tags = await Hashtag.find();
    res.json(tags);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Оновити хештег
export const updateHashtag = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.hashtag && !data.displayName)
      data.displayName = data.hashtag.replace(/^#/, "");

    const tag = await Hashtag.findByIdAndUpdate(req.params.id, data, { new: true });

    if (!tag) return res.status(404).json({ error: "Хештег не знайдено" });
    res.json(tag);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Видалити хештег
export const deleteHashtag = async (req, res) => {
  try {
    await Hashtag.findByIdAndDelete(req.params.id);
    res.json({ message: "Хештег видалено" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
