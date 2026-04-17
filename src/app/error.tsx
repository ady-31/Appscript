"use client";

import { useEffect } from "react";

import { Header } from "@/components/Header";

import styles from "./page.module.css";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Product listing failed", error);
  }, [error]);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <p className={styles.kicker}>Temporary issue</p>
          <h1 className={styles.title}>We could not load products.</h1>
          <p className={styles.subtitle}>
            Try again. If the issue persists, the product API might be unavailable.
          </p>
          <button
            type="button"
            onClick={reset}
            aria-label="Retry loading products"
            className={styles.retryButton}
          >
            Retry
          </button>
        </section>
      </main>
    </>
  );
}
