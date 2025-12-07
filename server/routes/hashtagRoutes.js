import express from "express";
import { createHashtag, getHashtags, updateHashtag, deleteHashtag } from "../controllers/hashtagController.js";

const router = express.Router();

router.post("/", createHashtag);
router.get("/", getHashtags);
router.put("/:id", updateHashtag);
router.delete("/:id", deleteHashtag);

export default router;
