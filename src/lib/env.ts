import "server-only";
import { parseServerEnv, type ServerEnv } from "./env-schema";

export function getServerEnv(): ServerEnv {
  return parseServerEnv();
}

export const env: ServerEnv = new Proxy({} as ServerEnv, {
  get(_target, prop: keyof ServerEnv) {
    return getServerEnv()[prop];
  },
});
