import { Header } from "@/components/Header";
import { SkeletonGrid } from "@/components/SkeletonGrid";

import styles from "./page.module.css";

export default function Loading() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <p className={styles.kicker}>Seasonal Curations</p>
          <h1 className={styles.title}>Loading Products</h1>
          <p className={styles.subtitle}>Fetching the latest catalog selection.</p>
        </section>

        <section className={styles.layout}>
          <div className={styles.sidebar}>
            <p className={styles.empty}>Preparing filters...</p>
          </div>
          <div className={styles.content}>
            <SkeletonGrid />
          </div>
        </section>
      </main>
    </>
  );
}
