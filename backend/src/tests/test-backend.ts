import { memberService } from "../services/memberService.js";
import { MemberDetailSchema, MemberSummarySchema, RoleSchema } from "../contracts/member.js";

async function runBackendTests() {
  console.log("▶ [Backend Open-SDLC Test] Testing Backend Services & Contracts...");

  // Test 1: Verify all 4 members
  const allMembers = memberService.getAll();
  if (allMembers.length !== 4) {
    throw new Error(`Expected 4 members, got ${allMembers.length}`);
  }
  console.log("✔ Test 1: Exactly 4 team members loaded and validated.");

  // Test 2: Validate each summary matches MemberSummarySchema
  for (const m of allMembers) {
    const parsed = MemberSummarySchema.safeParse(m);
    if (!parsed.success) {
      throw new Error(`Schema mismatch for member ${m.id}: ${parsed.error.message}`);
    }
  }
  console.log("✔ Test 2: All members comply with MemberSummarySchema.");

  // Test 3: Filter by roles (PM, BA, FE, BE)
  for (const role of ["PM", "BA", "FE", "BE"] as const) {
    const list = memberService.getAll(role);
    if (list.length !== 1) {
      throw new Error(`Expected exactly 1 member for role ${role}, got ${list.length}`);
    }
    if (list[0].role !== role) {
      throw new Error(`Role mismatch: expected ${role}, got ${list[0].role}`);
    }
  }
  console.log("✔ Test 3: Role filtering works accurately for all 4 roles (PM, BA, FE, BE).");

  // Test 4: Get detail by id
  const pmDetail = memberService.getById("pm-anh-nguyen");
  if (!pmDetail) {
    throw new Error("PM member detail not found.");
  }
  const parsedDetail = MemberDetailSchema.safeParse(pmDetail);
  if (!parsedDetail.success) {
    throw new Error(`PM detail does not match MemberDetailSchema: ${parsedDetail.error.message}`);
  }
  if (!pmDetail.contactLinks.email.includes("@")) {
    throw new Error("Invalid email in PM detail.");
  }
  console.log("✔ Test 4: Member detail lookup & full schema compliance verified.");

  // Test 5: Lookup non-existent id
  const notFound = memberService.getById("non-existent-id");
  if (notFound !== null) {
    throw new Error("Expected null for non-existent member id.");
  }
  console.log("✔ Test 5: Non-existent ID returns null (leads to 404 response).");

  console.log("🎉 ALL BACKEND TESTS PASSED SUCCESSFULLY!");
}

runBackendTests().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
