"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { SITE } from "@/content/site";
import type { ProtectedSlug } from "@/lib/nda";
import { LockIcon } from "./Icons";

export function PasswordGate({
  slug,
  projectTitle,
  summary,
}: {
  slug: ProtectedSlug;
  projectTitle: string;
  summary: string;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim() || submitting) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, password }),
      });

      let data: { ok?: boolean; error?: string } = {};
      try {
        data = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        data = {};
      }

      if (!res.ok) {
        setError(data.error ?? `Unable to unlock (${res.status}). Please try again.`);
        setSubmitting(false);
        return;
      }

      toast.success(`${projectTitle} unlocked`);
      router.refresh();
    } catch {
      setError("Network error — please try again.");
      setSubmitting(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      toast.success(`Copied ${SITE.email}`);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <div className="gate-wrap reveal-lead">
      <span className="gate-eyebrow">
        <LockIcon size={13} />
        <span>Protected case study</span>
      </span>

      <h1 className="gate-title">{projectTitle}</h1>
      <p className="gate-desc">{summary}</p>

      <form className="gate-form" onSubmit={handleSubmit}>
        <label htmlFor="nda-password" className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-3)" }}>
          PASSWORD
        </label>
        <input
          id="nda-password"
          type="password"
          className="gate-input"
          placeholder="Enter access password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          enterKeyHint="go"
          required
        />

        {error && (
          <p className="gate-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="pill-button" disabled={submitting}>
          {submitting ? "Verifying…" : "Unlock case study"}
        </button>
      </form>

      <p className="gate-footer-note">
        Need access?{" "}
        <button type="button" onClick={copyEmail}>
          Copy my email
        </button>{" "}
        or message me on{" "}
        <a
          href={SITE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: "3px" }}
        >
          LinkedIn
        </a>
        .
      </p>
    </div>
  );
}
