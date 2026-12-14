import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="container case-shell">
      <div style={{ maxWidth: "480px", paddingBlock: "48px" }}>
        <p className="section-index">404</p>
        <h1 className="case-hero-title" style={{ marginTop: "12px" }}>
          This page doesn’t exist.
        </h1>
        <p className="case-hero-lead" style={{ marginTop: "14px" }}>
          Head back to selected work or explore the infinite artifacts canvas.
        </p>
        <div style={{ marginTop: "24px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/" className="pill-button">
            <ArrowLeftIcon size={14} />
            <span>Back to work</span>
          </Link>
          <a href="/artifacts" className="pill-button pill-button--secondary">
            <span>Open Artifacts Canvas</span>
          </a>
        </div>
      </div>
    </div>
  );
}
