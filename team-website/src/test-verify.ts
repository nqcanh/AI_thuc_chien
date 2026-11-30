import { validateSeedData, verifyAllRolesPresent } from "../src/data/validator";
import { RoleSchema, MemberDetailSchema } from "../src/contracts/member";

function runTests() {
  console.log("▶ Running Open-SDLC Verification Tests for Team Website...");

  // Test 1: Verify seed data schema compliance
  const members = validateSeedData();
  if (members.length !== 4) {
    throw new Error(`Expected 4 members, got ${members.length}`);
  }
  console.log("✔ Test 1 Passed: Exactly 4 team members defined.");

  // Test 2: Verify all 4 roles are present (PM, BA, FE, BE)
  verifyAllRolesPresent();
  console.log("✔ Test 2 Passed: All required roles (PM, BA, FE, BE) are present.");

  // Test 3: Validate contact links format & email
  for (const m of members) {
    if (!m.contactLinks.email.includes("@")) {
      throw new Error(`Invalid email for member ${m.id}`);
    }
    if (m.featuredProjects.length === 0) {
      throw new Error(`Member ${m.id} missing featured projects`);
    }
  }
  console.log("✔ Test 3 Passed: Contact links, emails, and featured projects verified.");

  // Test 4: Role filter simulation
  const pmMembers = members.filter((m) => m.role === "PM");
  if (pmMembers.length !== 1 || pmMembers[0].name !== "Nguyễn Ngọc Anh") {
    throw new Error("PM role filter verification failed.");
  }
  console.log("✔ Test 4 Passed: Role filtering logic matches specification.");

  console.log("🎉 ALL TESTS PASSED SUCCESSFULLY!");
}

runTests();
