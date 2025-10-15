import express from "express";
import { getStats } from "../controllers/statsController.js";
import { verifyToken  } from "../middleware/authMiddleware.js"; // ✅ whichever middleware you use

const router = express.Router();

router.get("/", verifyToken , getStats);

export default router;
