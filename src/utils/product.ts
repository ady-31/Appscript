import { fallbackProducts } from "@/data/fallback-products";

export type ProductApiModel = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  rating: number;
  reviewCount: number;
};

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

export type ProductQuery = {
  category?: string;
  sort?: SortOption;
};

const PRODUCT_ENDPOINT = "https://fakestoreapi.com/products";
const REQUEST_TIMEOUT_MS = 8000;

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeProduct(item: ProductApiModel): Product {
  return {
    id: item.id,
    name: item.title,
    slug: toSlug(item.title),
    price: item.price,
    description: item.description,
    category: item.category,
    imageUrl: item.image,
    imageAlt: `${item.title} product image`,
    rating: item.rating?.rate ?? 0,
    reviewCount: item.rating?.count ?? 0
  };
}

function sortProducts(items: Product[], sort: SortOption): Product[] {
  const products = [...items];

  switch (sort) {
    case "price-asc":
      return products.sort((a, b) => a.price - b.price);
    case "price-desc":
      return products.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return products.sort((a, b) => b.rating - a.rating);
    default:
      return products.sort((a, b) => b.reviewCount - a.reviewCount);
  }
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(PRODUCT_ENDPOINT, {
      next: { revalidate: 300 },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error("Unable to fetch products.");
    }

    const rawData = (await response.json()) as ProductApiModel[];
    const normalized = rawData.map(normalizeProduct);

    return applyProductQuery(normalized, query);
  } catch (error) {
    console.error("Product API unavailable, using fallback catalog.", error);
    const normalizedFallback = fallbackProducts.map(normalizeProduct);
    return applyProductQuery(normalizedFallback, query);
  } finally {
    clearTimeout(timer);
  }
}

export function applyProductQuery(items: Product[], query: ProductQuery = {}): Product[] {
  const normalized = [...items];

  const categoryFilter = query.category?.trim().toLowerCase();
  const filtered = categoryFilter
    ? normalized.filter((product) => product.category.toLowerCase() === categoryFilter)
    : normalized;

  return sortProducts(filtered, query.sort ?? "featured");
}

export function getCategories(products: Product[]): string[] {
  return [...new Set(products.map((item) => item.category))].sort((a, b) =>
    a.localeCompare(b)
  );
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}
