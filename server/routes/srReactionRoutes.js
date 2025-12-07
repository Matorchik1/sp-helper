import express from "express";
import controller from "../controllers/srReactionController.js";

const router = express.Router();

router.get("/", controller.getAll);
router.get("/:chatId", controller.getByChat);
router.post("/", controller.createReaction);
router.put("/:id", controller.updateReaction);
router.delete("/:id", controller.deleteReaction);

export default router;
