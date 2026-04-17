import Image from "next/image";

import styles from "@/components/ProductCard.module.css";
import { formatPrice, type Product } from "@/utils/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card} aria-label={product.name}>
      <div className={styles.media}>
        <span className={styles.badge}>{product.category}</span>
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
          <a href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
            {product.name}
          </a>
        </h3>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.rating} aria-label={`Rated ${product.rating} out of 5`}>
            {product.rating.toFixed(1)} star ({product.reviewCount})
          </span>
        </div>
      </div>
    </article>
  );
}
