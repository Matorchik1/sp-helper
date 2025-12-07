import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/index.js";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

app.use(cors());
app.use(express.json());

// Тестовые роуты
app.get("/", (req, res) => {
  res.send("API працює 🚀");
});

// Подключаем API ДО запуска сервера
app.use("/api", routes);

app.get("/test", (req, res) => {
  res.send("Сервер работает без ограничений ✅");
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`✅ Сервер запущено на порті ${PORT}`));
});
