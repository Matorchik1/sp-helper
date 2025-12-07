import express from "express";
import { createScenario, getScenarios, updateScenario, deleteScenario } from "../controllers/scenarioController.js";

const router = express.Router();

router.post("/", createScenario);
router.get("/", getScenarios);
router.put("/:id", updateScenario);
router.delete("/:id", deleteScenario);

export default router;
