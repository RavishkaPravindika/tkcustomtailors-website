"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/not-found.module.css";

const EXISTING_ROUTES = new Set([
  "/",
  "/about",
  "/skills",
  "/craft",
  "/staff",
  "/gallery",
  "/guest-book",
  "/contact",
  "/admin",
  "/admin/login",
  "/admin/dashboard",
  "/admin/guest-book",
  "/admin/messages",
  "/admin/settings",
]);

interface NotFoundContentProps {
  variant?: "not-found" | "invalid";
}

export default function NotFoundContent({ variant }: NotFoundContentProps) {
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  const mode =
    variant ?? (EXISTING_ROUTES.has(normalizedPath) ? "not-found" : "invalid");

  const isInvalidPath = mode === "invalid";

  return (
    <div className={styles.wrapper}>
      {/* Background layer */}
      <div className={styles.bgPattern} />

      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logoWrapper}>
          <div className={styles.logoCircle}>
            <span className={styles.logoText}>T.K.</span>
          </div>
          <div className={styles.brandName}>T.K. Custom Tailors</div>
        </div>

        {/* Scissors divider */}
        <div className={styles.scissorsDivider}>
          <div className={styles.dividerLine} />
          <svg
            className={styles.scissorsIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="20" y1="4" x2="8.12" y2="15.88" />
            <line x1="14.47" y1="14.48" x2="20" y2="20" />
            <line x1="8.12" y1="8.12" x2="12" y2="12" />
          </svg>
          <div className={styles.dividerLine} />
        </div>

        {isInvalidPath ? (
          <>
            <div className={styles.errorCode}>404</div>
            <h1 className={styles.heading}>
              Invalid
              <br />
              <span className={styles.headingItalic}>Page</span>
            </h1>
            <p className={styles.subheading}>
              The path <strong style={{ color: "#ffffff", fontWeight: 500 }}>{pathname}</strong> is
              invalid. Please check the URL or return to the homepage.
            </p>
            <Link href="/" className={styles.btnHome}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Return to Homepage
            </Link>
          </>
        ) : (
          <>
            <div className={styles.errorCode}>404</div>
            <h1 className={styles.heading}>
              Page
              <br />
              <span className={styles.headingItalic}>Not Found</span>
            </h1>
          </>
        )}

        {/* Footer */}
        <p className={styles.footerText}>
          &copy; {new Date().getFullYear()} T.K. Custom Tailors. All rights reserved.
        </p>
      </div>
    </div>
  );
}
