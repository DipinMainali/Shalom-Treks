import { hash, verify } from "@node-rs/argon2";

const passwordHashOptions = {
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
  outputLen: 32,
};

let dummyHashPromise: Promise<string> | undefined;

export function hashAdminPassword(password: string) {
  return hash(password, passwordHashOptions);
}

export function verifyAdminPassword(passwordHash: string, password: string) {
  return verify(passwordHash, password);
}

export function getDummyAdminPasswordHash() {
  dummyHashPromise ??= hashAdminPassword(
    "invalid-admin-password-for-timing-equalization",
  );
  return dummyHashPromise;
}
