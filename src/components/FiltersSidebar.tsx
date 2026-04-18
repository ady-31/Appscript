"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "@/components/FiltersSidebar.module.css";

type FiltersSidebarProps = {
  categories: string[];
  selectedCategory: string;
};

const staticFacets = [
  "Occasion",
  "Work",
  "Fabric",
  "Segment",
  "Suitable for",
  "Raw materials",
  "Pattern"
];

export function FiltersSidebar({
  categories,
  selectedCategory
}: FiltersSidebarProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(selectedCategory);

  const categoryOptions = useMemo(() => ["all", ...categories], [categories]);

  function applyCategory(nextCategory: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  return (
    <aside id="filters" className={styles.panel} aria-label="Product filters">
      <div className={styles.toggleRow}>
        <label className={styles.checkboxLabel} htmlFor="customizable">
          <input id="customizable" type="checkbox" className={styles.checkbox} />
          <span>Customizable</span>
        </label>
      </div>

      <div className={styles.facetRow}>
        <p className={styles.facetTitle}>Ideal for</p>
        <select
          id="category"
          name="category"
          className={styles.select}
          value={category}
          onChange={(event) => {
            const nextValue = event.target.value;
            setCategory(nextValue);
            applyCategory(nextValue);
          }}
          aria-label="Filter by category"
          disabled={isPending}
        >
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option === "all" ? "All" : option}
            </option>
          ))}
        </select>
      </div>

      {staticFacets.map((facet) => (
        <div key={facet} className={styles.facetRow}>
          <p className={styles.facetTitle}>{facet}</p>
          <div className={styles.facetBottom}>
            <span className={styles.value}>All</span>
            <span className={styles.arrow} aria-hidden="true">
              v
            </span>
          </div>
        </div>
      ))}
    </aside>
  );
}
