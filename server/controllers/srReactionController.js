import SRReaction from "../models/SRReaction.js";

// --- функція розрахунку SR ---
function computeSR(reactions) {
  const likes = reactions.filter(r => r.type === "like").length;
  const total = reactions.length || 1;
  const srPercent = (likes / total) * 100;

  let bonus, points;
  if (srPercent >= 90) { bonus = "5: 90%+"; points = 5; }
  else if (srPercent >= 87) { bonus = "4: 87-90%"; points = 4; }
  else if (srPercent >= 83) { bonus = "3: 83-87%"; points = 3; }
  else if (srPercent >= 81) { bonus = "2: 81-83%"; points = 2; }
  else { bonus = "1: <81%"; points = -4.5; }

  return { srPercent, bonus, points };
}

// --- Створюємо нову реакцію ---
async function createReaction(req, res) {
  try {
    const { chatId, type, month, week } = req.body;
    if (!chatId || !type || !month || !week)
      return res.status(400).json({ message: "Вкажіть chatId, type, month, week" });

    const now = new Date();

    // Получаем все реакции месяца до текущего момента
    const pastMonthReactions = await SRReaction.find({
      month,
      date: { $lte: now }
    }).sort({ date: 1 });

    // Реакции недели до текущей
    const pastWeekReactions = pastMonthReactions.filter(r => r.week === week);

    // Включаем текущую реакцию для расчета SR
    const monthSR = computeSR([...pastMonthReactions, { type }]);
    const weekSR = computeSR([...pastWeekReactions, { type }]);

    const reaction = new SRReaction({
      chatId,
      type,
      month,
      week,
      date: now,
      monthSrPercent: monthSR.srPercent,
      monthBonus: monthSR.bonus,
      monthPoints: monthSR.points,
      weekSrPercent: weekSR.srPercent,
      weekBonus: weekSR.bonus,
      weekPoints: weekSR.points
    });

    await reaction.save();

    res.status(201).json({ message: "Реакцію додано", reaction });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Помилка при створенні реакції" });
  }
}
// --- Отримати всі реакції ---
async function getAll(req, res) {
  try {
    const reactions = await SRReaction.find().sort({ date: -1 });
    res.json(reactions);
  } catch (err) {
    res.status(500).json({ message: "Помилка при отриманні" });
  }
}

// --- Отримати по chatId ---
async function getByChat(req, res) {
  try {
    const { chatId } = req.params;
    const reactions = await SRReaction.find({ chatId }).sort({ date: -1 });
    res.json(reactions);
  } catch (err) {
    res.status(500).json({ message: "Помилка при отриманні реакцій за chatId" });
  }
}

// --- Оновлення реакції ---
async function updateReaction(req, res) {
  try {
    const { id } = req.params;
    const { chatId, type, month, week } = req.body;
    if (!chatId || !type || !month || !week)
      return res.status(400).json({ message: "Вкажіть chatId, type, month, week" });

    const reaction = await SRReaction.findById(id);
    if (!reaction) return res.status(404).json({ message: "Реакцію не знайдено" });

    reaction.chatId = chatId;
    reaction.type = type;
    reaction.month = month;
    reaction.week = week;

    const now = reaction.date;

    const pastMonthReactions = await SRReaction.find({
      month,
      date: { $lte: now },
      _id: { $ne: reaction._id } // не учитываем саму обновляемую
    }).sort({ date: 1 });

    const pastWeekReactions = pastMonthReactions.filter(r => r.week === week);

    const monthSR = computeSR([...pastMonthReactions, reaction]);
    const weekSR = computeSR([...pastWeekReactions, reaction]);

    reaction.monthSrPercent = monthSR.srPercent;
    reaction.monthBonus = monthSR.bonus;
    reaction.monthPoints = monthSR.points;

    reaction.weekSrPercent = weekSR.srPercent;
    reaction.weekBonus = weekSR.bonus;
    reaction.weekPoints = weekSR.points;

    await reaction.save();

    res.json({ message: "Реакцію оновлено", reaction });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Помилка при оновленні реакції" });
  }
}

// --- Видалення реакції ---
async function deleteReaction(req, res) {
  try {
    const { id } = req.params;
    const reaction = await SRReaction.findById(id);
    if (!reaction) return res.status(404).json({ message: "Реакцію не знайдено" });

    await SRReaction.findByIdAndDelete(id);

    res.json({ message: "Реакцію видалено" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Помилка при видаленні" });
  }
}

export default {
  createReaction,
  getAll,
  getByChat,
  updateReaction,
  deleteReaction
};
