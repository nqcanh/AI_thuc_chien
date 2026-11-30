import { MemberDetail, MemberDetailSchema, MemberSummary, Role, RoleFilter } from "../contracts/member.js";
import membersData from "../data/members.json";

export class MemberService {
  private members: MemberDetail[];

  constructor() {
    // Validate each member against MemberDetailSchema on startup
    this.members = membersData.map((item) => {
      const parsed = MemberDetailSchema.safeParse(item);
      if (!parsed.success) {
        throw new Error(`Data validation failed for member: ${item.id} - ${parsed.error.message}`);
      }
      return parsed.data;
    });
  }

  getAll(roleFilter?: RoleFilter): MemberSummary[] {
    let filtered = this.members;
    if (roleFilter && roleFilter !== "All") {
      filtered = this.members.filter((m) => m.role === roleFilter);
    }
    return filtered.map((m) => ({
      id: m.id,
      name: m.name,
      role: m.role,
      roleTitle: m.roleTitle,
      avatarUrl: m.avatarUrl,
      bio: m.bio,
      skills: m.skills,
    }));
  }

  getById(id: string): MemberDetail | null {
    const member = this.members.find((m) => m.id === id);
    return member || null;
  }
}

export const memberService = new MemberService();
