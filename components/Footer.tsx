"use client";

import Link from "next/link";
import { toast } from "sonner";
import { SITE } from "@/content/site";
import { ArrowUpRightIcon, CopyIcon } from "./Icons";
import { LiveClock } from "./LiveClock";
import { SpringToy } from "./SpringToy";

export function Footer() {
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      toast.success(`Copied ${SITE.email}`);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-left">
            <h2 className="footer-heading">
              Always happy to talk motion, visual craft, or building something new.
            </h2>

            <div className="footer-columns">
              <div>
                <p className="footer-col-label">Index</p>
                <ul className="footer-links">
                  <li>
                    <Link href="/" className="footer-link">
                      Work
                    </Link>
                  </li>
                  <li>
                    <a href={SITE.links.artifacts} className="footer-link">
                      <span>Artifacts Canvas</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE.links.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      <span>Resume</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="footer-col-label">Say Hi</p>
                <ul className="footer-links">
                  <li>
                    <button type="button" className="footer-link" onClick={copyEmail}>
                      <span>Email</span>
                      <CopyIcon size={12} />
                    </button>
                  </li>
                  <li>
                    <a
                      href={SITE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      <span>GitHub</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <SpringToy />
        </div>

        <div className="footer-bottom">
          <LiveClock />
          <span>{SITE.location.toUpperCase()}</span>
        </div>

        <div className="footer-watermark" aria-hidden>
          {SITE.name}
        </div>
      </div>
    </footer>
  );
}
