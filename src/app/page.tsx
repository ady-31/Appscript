import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FiltersSidebar } from "@/components/FiltersSidebar";
import { ProductGrid } from "@/components/ProductGrid";
import { SortDropdown } from "@/components/SortDropdown";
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
          <h1 id="plp-title" className={styles.title}>
            Discover our products
          </h1>
          <p className={styles.subtitle}>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor
            integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </section>

        <section className={styles.toolbar} aria-label="Product list actions">
          <div className={styles.toolbarLeft}>
            <p className={styles.count} aria-live="polite">
              {products.length} items
            </p>
            <a href="#filters" className={styles.hideFilter}>
              Hide filter
            </a>
          </div>

          <SortDropdown selectedSort={selectedSort} />
        </section>

        <section className={styles.layout}>
          <div className={styles.sidebar}>
            <FiltersSidebar categories={categories} selectedCategory={selectedCategory} />
          </div>

          <div className={styles.content} id="products">
            <h2 className="visuallyHidden">Product Results</h2>

            {products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <p className={styles.empty}>No products match these filters. Reset and try again.</p>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
    </>
  );
}
