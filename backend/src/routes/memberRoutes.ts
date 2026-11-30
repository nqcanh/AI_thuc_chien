import { Router } from "express";
import { memberController } from "../controllers/memberController.js";

export const memberRouter = Router();

// GET /api/members?role=...
memberRouter.get("/", (req, res) => memberController.getMembers(req, res));

// GET /api/members/:id
memberRouter.get("/:id", (req, res) => memberController.getMemberById(req, res));
