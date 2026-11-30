import { NextRequest, NextResponse } from "next/server";
import membersData from "@/data/members.json";
import { MemberDetail, MemberSummary, RoleSchema } from "@/contracts/member";

const allMembers = membersData as MemberDetail[];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const roleParam = searchParams.get("role");

    let filtered = allMembers;

    if (roleParam && roleParam !== "All") {
      const parsedRole = RoleSchema.safeParse(roleParam);
      if (!parsedRole.success) {
        return NextResponse.json(
          { error: `Invalid role parameter: ${roleParam}. Valid roles are PM, BA, FE, BE, All` },
          { status: 400 }
        );
      }
      filtered = allMembers.filter((m) => m.role === parsedRole.data);
    }

    // Convert to summaries
    const summaries: MemberSummary[] = filtered.map((m) => ({
      id: m.id,
      name: m.name,
      role: m.role,
      roleTitle: m.roleTitle,
      avatarUrl: m.avatarUrl,
      bio: m.bio,
      skills: m.skills,
    }));

    return NextResponse.json({ members: summaries });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
