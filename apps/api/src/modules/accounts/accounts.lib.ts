import { hash, verify } from "@node-rs/argon2";
import { MIN_PASSWORD_LENGTH } from "./accounts.constants.ts";

// ADR 03: Argon2id, password at least 10 characters (NFR-SEC-02).

export async function hashPassword(password: string): Promise<string> {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Password must have at least ${MIN_PASSWORD_LENGTH} characters`);
  }
  return hash(password); // Argon2id with the library's recommended cost
}

export function verifyPassword(passwordHash: string, password: string): Promise<boolean> {
  return verify(passwordHash, password);
}
