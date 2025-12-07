// server/routes/highlightWordRoutes.js
import express from "express";
import { getAllWords, createWord, updateWord, deleteWord } from "../controllers/highlightWordController.js";

const router = express.Router();

router.get("/", getAllWords);
router.post("/", createWord);
router.put("/:id", updateWord);
router.delete("/:id", deleteWord);

export default router;
