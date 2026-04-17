import Link from "next/link";

import styles from "@/components/Header.module.css";

export function Header() {
  return (
    <header className={styles.header} aria-label="Store Header">
      <div className={styles.wrap}>
        <Link href="/" className={styles.brand} aria-label="Appscrip home page">
          Appscrip Select
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href="#products">Shop</a>
          <a href="#filters">Filters</a>
          <a href="#about">Editorial Picks</a>
          <Link href="/" className={styles.pill} aria-label="View cart">
            Cart (0)
          </Link>
        </nav>
      </div>
    </header>
  );
}
