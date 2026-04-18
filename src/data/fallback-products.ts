import type { ProductApiModel } from "@/utils/product";

export const fallbackProducts: ProductApiModel[] = [
  {
    id: 9001,
    title: "Woven Leather Crossbody Bag",
    price: 129.99,
    description: "Compact woven crossbody bag with adjustable strap and secure closure.",
    category: "women's clothing",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.4,
      count: 125
    }
  },
  {
    id: 9002,
    title: "Minimal Canvas Backpack",
    price: 89.0,
    description: "Lightweight canvas backpack made for everyday commuting and travel.",
    category: "men's clothing",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.1,
      count: 98
    }
  },
  {
    id: 9003,
    title: "Classic White Cap",
    price: 32.0,
    description: "Breathable cotton cap with a structured front and adjustable fit.",
    category: "men's clothing",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.0,
      count: 77
    }
  },
  {
    id: 9004,
    title: "Ceramic Bear Figurine",
    price: 45.5,
    description: "Hand-finished decorative figurine in a playful collectible style.",
    category: "jewelery",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.7,
      count: 64
    }
  },
  {
    id: 9005,
    title: "Grid Pattern Dress",
    price: 119.95,
    description: "Soft drape midi dress with subtle grid texture and tailored seams.",
    category: "women's clothing",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.3,
      count: 112
    }
  },
  {
    id: 9006,
    title: "Essential Travel Pouch",
    price: 39.99,
    description: "Multi-pocket travel pouch for cosmetics, gadgets, and accessories.",
    category: "electronics",
    image: "/product-placeholder.svg",
    rating: {
      rate: 4.2,
      count: 91
    }
  }
];
