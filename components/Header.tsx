"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { SITE } from "@/content/site";
import { ArrowUpRightIcon, CheckIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  const isWork = pathname === "/" || pathname.startsWith("/work");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      toast.success(`Copied ${SITE.email}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="wordmark">
          {SITE.name}
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <Link href="/" className="nav-link" data-active={isWork}>
            {isWork && <span className="nav-dot" aria-hidden />}
            <span>Work</span>
          </Link>

          <a href={SITE.links.artifacts} className="nav-link">
            <span>Artifacts</span>
            <ArrowUpRightIcon size={12} />
          </a>

          <a
            href={SITE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="nav-link"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
          >
            {copied ? (
              <>
                <CheckIcon size={12} />
                <span>Copied</span>
              </>
            ) : (
              <span>Email</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
