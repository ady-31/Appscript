import { Header } from "@/components/Header";
import { FiltersSidebar } from "@/components/FiltersSidebar";
import { ProductGrid } from "@/components/ProductGrid";
import { applyProductQuery, getCategories, getProducts, type SortOption } from "@/utils/product";
import { buildProductListSchema, safeJsonLd } from "@/utils/seo";

import styles from "./page.module.css";

export const dynamic = "force-dynamic";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSingleParam(value: string | string[] | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  return Array.isArray(value) ? value[0] : value;
}

function toSortOption(value: string | undefined): SortOption {
  const allowed: SortOption[] = ["featured", "price-asc", "price-desc", "rating-desc"];

  if (value && allowed.includes(value as SortOption)) {
    return value as SortOption;
  }

  return "featured";
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedParams = await searchParams;
  const selectedCategory = (getSingleParam(resolvedParams.category) ?? "all").toLowerCase();
  const selectedSort = toSortOption(getSingleParam(resolvedParams.sort));

  const allProducts = await getProducts();
  const categories = getCategories(allProducts);

  const products = applyProductQuery(allProducts, {
    category: selectedCategory === "all" ? undefined : selectedCategory,
    sort: selectedSort
  });

  const schema = buildProductListSchema(products);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero} aria-labelledby="plp-title">
          <p className={styles.kicker}>Seasonal Curations</p>
          <h1 id="plp-title" className={styles.title}>
            Discover Products Worth Keeping
          </h1>
          <p className={styles.subtitle}>
            Engineered for speed and relevance, this listing is server-rendered for SEO while
            preserving a fast, responsive shopping experience.
          </p>
        </section>

        <section className={styles.layout}>
          <div className={styles.sidebar}>
            <FiltersSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              selectedSort={selectedSort}
            />
          </div>

          <div className={styles.content} id="products">
            <div className={styles.toolbar}>
              <h2 className={styles.heading}>Product Results</h2>
              <p className={styles.count} aria-live="polite">
                {products.length} items found
              </p>
            </div>

            {products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <p className={styles.empty}>No products match these filters. Reset and try again.</p>
            )}
          </div>
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.heading}>
            Curated for Everyday Performance
          </h2>
          <p className={styles.aboutText}>
            This catalog is rendered on the server for search visibility and speed, then enhanced
            with lightweight client-side controls for filtering and sorting.
          </p>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
    </>
  );
}
