// routes/allowedSiteRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/allowedSiteController");

router.get("/", controller.getAllSites);
router.post("/", controller.createSite);
router.put("/:id", controller.updateSite);
router.delete("/:id", controller.deleteSite);

module.exports = router;
