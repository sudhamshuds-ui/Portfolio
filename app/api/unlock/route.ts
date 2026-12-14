import { NextResponse } from "next/server";
import {
  createUnlockToken,
  getConfiguredPassword,
  getCookieName,
  verifyPassword,
  type ProtectedSlug,
} from "@/lib/nda";

const PROTECTED_SLUGS = new Set<ProtectedSlug>(["sense", "google"]);

function isProtectedSlug(value: unknown): value is ProtectedSlug {
  return typeof value === "string" && PROTECTED_SLUGS.has(value as ProtectedSlug);
}

export async function POST(request: Request) {
  let body: { slug?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { slug?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const { slug, password } = body;
  if (!isProtectedSlug(slug) || typeof password !== "string") {
    return NextResponse.json({ error: "Missing project or password." }, { status: 400 });
  }

  if (!getConfiguredPassword(slug)) {
    return NextResponse.json(
      {
        error:
          "Password environment variable is not configured yet. Set SENSE_PASSWORD / GOOGLE_PASSWORD in .env.local or Vercel.",
      },
      { status: 503 }
    );
  }

  if (!verifyPassword(slug, password)) {
    return NextResponse.json({ error: "Incorrect password. Try again or reach out for access." }, { status: 401 });
  }

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getCookieName(slug), createUnlockToken(slug), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24 * 14, // 14 days
  });
  return response;
}
