import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Sign-up is closed. Only someone holding the owner's SIGNUP_CODE can create an account; with no code
 * set, nobody can. Existing accounts are not affected.
 */
export const SIGNUP_CLOSED = "Sign-up is closed. You need an invitation code from the owner.";

const digest = (s: string) => createHash("sha256").update(s).digest();
export function invited(code: unknown): boolean {
  const wanted = process.env.SIGNUP_CODE?.trim() ?? "";
  return wanted.length >= 16 && typeof code === "string" && timingSafeEqual(digest(code.trim()), digest(wanted));
}
