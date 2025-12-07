import express from "express";
import categoryRoutes from "./categoryRoutes.js";
import templateRoutes from "./templateRoutes.js";
import scenarioRoutes from "./scenarioRoutes.js";
import hashtagRoutes from "./hashtagRoutes.js";
import bankStatementRoutes from "./bankStatementRoutes.js";
import nameRoutes from "./nameRoutes.js";
import allowedSiteRoutes from "./allowedSiteRoutes.js";
import highlightWordRoutes from "./highlightWordRoutes.js";
import srReactionRoutes from "./srReactionRoutes.js";

import groupRoutes from "./event/eventGroupRoutes.js";
import eventRoutes from "./event/eventRoutes.js";
import eventActionRoutes from "./event/eventActionRoutes.js";

const router = express.Router();


// Підключаємо всі підроути
router.use("/categories", categoryRoutes);
router.use("/templates", templateRoutes);
router.use("/scenarios", scenarioRoutes);
router.use("/hashtags", hashtagRoutes);
router.use("/bankStatements", bankStatementRoutes);
router.use("/names", nameRoutes);
router.use("/sites", allowedSiteRoutes);
router.use("/highlight-words", highlightWordRoutes);
router.use('/srreaction', srReactionRoutes);

router.use("/groups", groupRoutes);
router.use("/events", eventRoutes);
router.use("/eventActions", eventActionRoutes);

export default router;
