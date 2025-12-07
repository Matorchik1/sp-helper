// routes/bankStatementRoutes.js
import express from "express";
import {
  createBankStatement,
  getBankStatements,
  getBankStatementById,
  updateBankStatement,
  deleteBankStatement
} from "../controllers/bankStatementController.js";

const router = express.Router();

router.post("/", createBankStatement);
router.get("/", getBankStatements);
router.get("/:id", getBankStatementById);
router.put("/:id", updateBankStatement);
router.delete("/:id", deleteBankStatement);

export default router;
