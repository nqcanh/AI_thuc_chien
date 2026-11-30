import membersData from "./members.json";
import { MemberDetail, MemberDetailSchema } from "../contracts/member";

export function validateSeedData(): MemberDetail[] {
  const rawList = membersData as unknown[];
  const parsed = rawList.map((m) => MemberDetailSchema.parse(m));
  return parsed;
}

// Ensure 4 distinct roles exist
export function verifyAllRolesPresent(): boolean {
  const members = validateSeedData();
  const roles = new Set(members.map((m) => m.role));
  const expected = ["PM", "BA", "FE", "BE"] as const;
  for (const r of expected) {
    if (!roles.has(r)) {
      throw new Error(`Missing expected role: ${r}`);
    }
  }
  return true;
}
