import crypto from "node:crypto";
import { cookies } from "next/headers";

export type ProtectedSlug = "sense" | "google";

const COOKIE_PREFIX = "sd_nda_";

function getSessionSecret(): string {
  return (
    process.env.NDA_SESSION_SECRET ||
    process.env.SENSE_PASSWORD ||
    "local-dev-session-secret-change-in-prod"
  );
}

export function getConfiguredPassword(slug: ProtectedSlug): string | null {
  if (slug === "sense") {
    return process.env.SENSE_PASSWORD?.trim() || null;
  }
  if (slug === "google") {
    return (
      process.env.GOOGLE_PASSWORD?.trim() ||
      process.env.SENSE_PASSWORD?.trim() ||
      null
    );
  }
  return null;
}

function signToken(slug: ProtectedSlug): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(`unlocked:${slug}`)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPassword(slug: ProtectedSlug, candidate: string): boolean {
  const expected = getConfiguredPassword(slug);
  if (!expected) return false;
  return safeEqual(candidate.trim(), expected);
}

export function getCookieName(slug: ProtectedSlug): string {
  return `${COOKIE_PREFIX}${slug}`;
}

export function createUnlockToken(slug: ProtectedSlug): string {
  return signToken(slug);
}

export async function isProjectUnlocked(slug: ProtectedSlug): Promise<boolean> {
  const store = await cookies();
  const token = store.get(getCookieName(slug))?.value;
  if (!token) return false;
  return safeEqual(token, signToken(slug));
}
