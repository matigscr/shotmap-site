import Link from "next/link";
import styles from "./StudioHeader.module.css";

type Page = "home" | "access" | "support" | "privacy";

export function StudioHeader({ page }: { page: Page }) {
  const home = page === "home";
  return (
    <header className={`studio-header ${styles.header}`} id="top">
      <nav aria-label="Main">
        <a className="studio-brand" href={home ? "#top" : "/"}>ShotMap Studio</a>
        <div className="studio-links">
          {home ? (
            <>
              <a href="#how-it-works">How it works</a>
              <a href="#pricing">Pricing</a>
            </>
          ) : <Link href="/">Overview</Link>}
          {page === "access" ? (
            <a href="/access-subscription-terms">Access Terms</a>
          ) : <Link href="/access">Access</Link>}
          <Link href="/support" aria-current={page === "support" ? "page" : undefined}>Support</Link>
          <Link href="/privacy" aria-current={page === "privacy" ? "page" : undefined}>Privacy</Link>
        </div>
        {page === "access" ? (
          <a className="studio-parent" href="https://access.shotmapstudio.com">Open Access ↗</a>
        ) : (
          <a className="studio-parent" href="https://matigs.app/professional/" target="_blank" rel="noopener">
            Matigs Professional ↗
          </a>
        )}
      </nav>
    </header>
  );
}
