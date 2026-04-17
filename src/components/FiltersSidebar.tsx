"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "@/components/FiltersSidebar.module.css";
import type { SortOption } from "@/utils/product";

type FiltersSidebarProps = {
  categories: string[];
  selectedCategory: string;
  selectedSort: SortOption;
};

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" }
];

export function FiltersSidebar({
  categories,
  selectedCategory,
  selectedSort
}: FiltersSidebarProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(selectedCategory);
  const [sort, setSort] = useState<SortOption>(selectedSort);

  const categoryOptions = useMemo(() => ["all", ...categories], [categories]);

  function applyFilters(nextCategory: string, nextSort: SortOption) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }

    if (nextSort === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", nextSort);
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters(category, sort);
  }

  function onReset() {
    setCategory("all");
    setSort("featured");
    applyFilters("all", "featured");
  }

  return (
    <aside id="filters" className={styles.panel} aria-label="Product filters">
      <h2 className={styles.title}>Refine Products</h2>
      <form className={styles.controls} onSubmit={onSubmit}>
        <div className={styles.group}>
          <label htmlFor="category" className={styles.label}>
            Category
          </label>
          <select
            id="category"
            name="category"
            className={styles.select}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All Categories" : option}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.group}>
          <label htmlFor="sort" className={styles.label}>
            Sort
          </label>
          <select
            id="sort"
            name="sort"
            className={styles.select}
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            aria-label="Sort product listing"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={onReset}>
            Reset
          </button>
          <button
            type="submit"
            className={`${styles.btn} ${styles.primary}`}
            disabled={isPending}
            aria-label="Apply product filters"
          >
            {isPending ? "Applying" : "Apply"}
          </button>
        </div>
      </form>
    </aside>
  );
}
