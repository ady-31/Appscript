"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "@/components/SortDropdown.module.css";
import type { SortOption } from "@/utils/product";

type SortDropdownProps = {
  selectedSort: SortOption;
};

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" }
];

export function SortDropdown({ selectedSort }: SortDropdownProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextSort = event.target.value as SortOption;
    const params = new URLSearchParams(searchParams.toString());

    if (nextSort === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", nextSort);
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  return (
    <select
      className={styles.select}
      aria-label="Sort product results"
      value={selectedSort}
      onChange={onChange}
      disabled={isPending}
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
