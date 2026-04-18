import Image from "next/image";
import Link from "next/link";

import styles from "@/components/ProductCard.module.css";
import { formatPrice, type Product } from "@/utils/product";

type ProductCardProps = {
  product: Product;
  index: number;
};

export function ProductCard({ product, index }: ProductCardProps) {
  const showNewBadge = index === 0;
  const showStockBadge = index % 7 === 1;

  return (
    <article className={styles.card} aria-label={product.name}>
      <div className={styles.media}>
        {showNewBadge ? <span className={styles.badge}>New product</span> : null}
        {showStockBadge ? <span className={styles.stock}>Out of stock</span> : null}
        <Image
          src={product.imageUrl}
          alt={product.imageAlt}
          fill
          className={styles.image}
          sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 25vw"
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
            {product.name.toUpperCase()}
          </Link>
        </h3>
        <div className={styles.footer}>
          <p className={styles.signin}>
            <Link href="/">Sign in</Link> or Create an account to see pricing
          </p>
          <button type="button" className={styles.wishBtn} aria-label={`Save ${product.name}`}>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path
                d="M12 21s-6.5-4.35-9.2-8.06C.98 10.45 1.7 6.75 4.8 5.4c2.24-.97 4.1.08 5.2 1.48 1.1-1.4 2.97-2.45 5.2-1.48 3.1 1.35 3.82 5.05 2 7.54C18.5 16.65 12 21 12 21z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <p className={styles.price}>{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
