import path from "node:path";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { responseStoreServiceBinding } from "./cloudflare.config";
import { responseStoreAdapter } from "@vinext/cloudflare/cache/response-store-adapter";

const nativeStub = path.resolve(
  import.meta.dirname,
  "src/lib/cf-stubs/native-node-stub.ts",
);

export default defineConfig({
  resolve: {
    alias: {
      "@node-rs/argon2": nativeStub,
      "@prisma/adapter-better-sqlite3": nativeStub,
      "better-sqlite3": nativeStub,
    },
  },
  plugins: [
    vinext({
      cache: responseStoreAdapter(),
    }),
    cloudflare({
      auxiliaryWorkers: [{ config: responseStoreServiceBinding }],
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
