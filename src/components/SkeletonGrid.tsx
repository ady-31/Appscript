import styles from "@/components/SkeletonGrid.module.css";

type SkeletonGridProps = {
  count?: number;
};

export function SkeletonGrid({ count = 9 }: SkeletonGridProps) {
  return (
    <ul className={styles.grid} aria-label="Loading products">
      {Array.from({ length: count }).map((_, index) => (
        <li key={index} className={styles.card}>
          <div className={styles.block} />
        </li>
      ))}
    </ul>
  );
}
