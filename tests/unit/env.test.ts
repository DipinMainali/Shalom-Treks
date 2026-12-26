import { describe, expect, it, vi } from "vitest";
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

  it("rejects missing DATABASE_URL when validated", () => {
    expect(() => parseServerEnv({})).toThrow(ZodError);
  });

  it("loads @/lib/env lazily without throwing at module import time", async () => {
    const originalUrl = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    vi.resetModules();

    try {
      const envModule = await import("@/lib/env");
      expect(() => envModule.getServerEnv()).toThrow(ZodError);
      expect(() => envModule.env.DATABASE_URL).toThrow(ZodError);
    } finally {
      if (originalUrl !== undefined) {
        process.env.DATABASE_URL = originalUrl;
      } else {
        delete process.env.DATABASE_URL;
      }
      vi.resetModules();
    }
  });
});
