import { NextRequest, NextResponse } from "next/server";
import membersData from "@/data/members.json";
import { MemberDetail } from "@/contracts/member";

const allMembers = membersData as MemberDetail[];

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const member = allMembers.find((m) => m.id === id);

    if (!member) {
      return NextResponse.json(
        { error: `Member with id '${id}' not found` },
        { status: 404 }
      );
    }

    return NextResponse.json({ member });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
