import { Request, Response } from "express";
import { memberService } from "../services/memberService.js";
import { RoleFilterSchema } from "../contracts/member.js";

export class MemberController {
  getMembers(req: Request, res: Response): void {
    try {
      const rawRole = (req.query.role as string) || "All";
      const parsedRole = RoleFilterSchema.safeParse(rawRole);

      if (!parsedRole.success) {
        res.status(400).json({
          error: "Invalid role filter. Allowed values: All, PM, BA, FE, BE",
        });
        return;
      }

      const members = memberService.getAll(parsedRole.data);
      res.json({ members });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Internal server error" });
    }
  }

  getMemberById(req: Request, res: Response): void {
    try {
      const { id } = req.params;
      if (!id || typeof id !== "string") {
        res.status(400).json({ error: "Missing or invalid member id parameter" });
        return;
      }

      const member = memberService.getById(id);
      if (!member) {
        res.status(404).json({ error: `Member with id '${id}' not found` });
        return;
      }

      res.json({ member });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Internal server error" });
    }
  }
}

export const memberController = new MemberController();
