import { describe, expect, it } from "vitest";
import { ZodError } from "zod";
import { parseServerEnv } from "@/lib/env-schema";

describe("server environment validation", () => {
  it("accepts a SQLite URL and supplies the development default", () => {
    expect(parseServerEnv({ DATABASE_URL: "file:./prisma/dev.db" })).toEqual({
      DATABASE_URL: "file:./prisma/dev.db",
      NODE_ENV: "development",
    });
  });

  it("rejects non-SQLite database URLs", () => {
    expect(() =>
      parseServerEnv({ DATABASE_URL: "postgres://localhost/db" }),
    ).toThrow(ZodError);
  });
});
