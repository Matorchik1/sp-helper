const express = require("express");
const router = express.Router();
const c = require("../../controllers/event/eventActionController");

router.post("/", c.create);
router.get("/", c.getAll);
router.get("/:id", c.getOne);
router.get("/event/:eventId", c.getByEvent);
router.put("/:id", c.update);
router.delete("/:id", c.delete);

module.exports = router;
