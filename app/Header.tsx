"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Life at GOS", href: "/#day" },
  { label: "Campuses", href: "/#welcome" },
  { label: "Admissions", href: "/#visit" },
  { label: "Accolades", href: "/#results" },
  { label: "Mandatory Public Disclosure", href: "/#faq" },
  { label: "GOS social", href: "/#gallery" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <nav aria-label="Main navigation" className={styles.nav}>
        <ul className={styles.navList}>
          {links.map(({ label, href }) => {
            const isPageLink = href === "/" || href === "/about";
            const isActive = pathname === href;

            return (
              <li className={styles.navItem} key={label}>
                {isPageLink ? (
                  <Link
                    className={`${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{label}</span>
                  </Link>
                ) : (
                  <span className={styles.navLink}>
                    <span>{label}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
