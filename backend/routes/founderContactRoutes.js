import express from "express";
import { contactFounder } from "../controllers/founderContactController.js";

const router = express.Router();

router.post("/", contactFounder);

export default router;
