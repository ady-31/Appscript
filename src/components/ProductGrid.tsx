import { ProductCard } from "@/components/ProductCard";
import styles from "@/components/ProductGrid.module.css";
import type { Product } from "@/utils/product";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className={styles.grid} aria-label="Product list">
      {products.map((product, index) => (
        <li key={product.id} className={styles.item}>
          <ProductCard product={product} index={index} />
        </li>
      ))}
    </ul>
  );
}
