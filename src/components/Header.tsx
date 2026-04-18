import Link from "next/link";

import styles from "@/components/Header.module.css";

export function Header() {
  return (
    <header className={styles.header} aria-label="Store Header">
      <div className={styles.topRow}>
        <button type="button" className={styles.mark} aria-label="Open app menu">
          MM
        </button>

        <Link href="/" className={styles.brand} aria-label="Appscrip home page">
          LOGO
        </Link>

        <div className={styles.actions}>
          <button type="button" className={styles.actionBtn} aria-label="Search">
            Search
          </button>
          <button type="button" className={styles.actionBtn} aria-label="Wishlist">
            Wish
          </button>
          <button type="button" className={styles.actionBtn} aria-label="Cart">
            Bag
          </button>
          <button type="button" className={styles.actionBtn} aria-label="Profile">
            User
          </button>
          <button type="button" className={styles.actionBtn} aria-label="Language selector">
            ENG
          </button>
        </div>
      </div>

      <nav className={styles.navRow} aria-label="Primary navigation">
        <a href="#products">Shop</a>
        <a href="#filters">Skills</a>
        <a href="#products">Stories</a>
        <a href="#plp-title">About</a>
        <a href="#contact">Contact us</a>
      </nav>

      <div className={styles.divider}>
        <div className={styles.line} />
      </div>
    </header>
  );
}
