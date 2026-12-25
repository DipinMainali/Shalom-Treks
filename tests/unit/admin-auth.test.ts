import { describe, expect, it } from "vitest";
import {
  hashAdminPassword,
  verifyAdminPassword,
} from "@/server/auth/admin-password";
import { getSafeAdminReturnPath } from "@/server/auth/admin-redirect";

describe("admin authentication helpers", () => {
  it("uses a secure Argon2id password hash", async () => {
    const password = "a-long-test-password-2026";
    const passwordHash = await hashAdminPassword(password);

    expect(passwordHash).toMatch(/^\$argon2id\$/);
    await expect(verifyAdminPassword(passwordHash, password)).resolves.toBe(
      true,
    );
    await expect(
      verifyAdminPassword(passwordHash, "incorrect-password"),
    ).resolves.toBe(false);
  });

  it("only allows localized admin return paths and defaults to the overview root", () => {
    expect(getSafeAdminReturnPath(undefined, "en")).toBe("/en/admin");
    expect(getSafeAdminReturnPath("/en/admin", "en")).toBe("/en/admin");
    expect(getSafeAdminReturnPath("/he/admin?view=ops", "he")).toBe(
      "/he/admin?view=ops",
    );
    expect(
      getSafeAdminReturnPath("/en/admin/bookings?status=pending", "en"),
    ).toBe("/en/admin/bookings?status=pending");
    expect(getSafeAdminReturnPath("https://example.com", "en")).toBe(
      "/en/admin",
    );
    expect(getSafeAdminReturnPath("//example.com", "he")).toBe("/he/admin");
    expect(getSafeAdminReturnPath("/he/admin/login", "he")).toBe("/he/admin");
    expect(getSafeAdminReturnPath("/en/admin/reports", "he")).toBe(
      "/he/admin",
    );
  });
});
