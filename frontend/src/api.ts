import { colors, gsmOptions, products } from "./data";
import type { ColorOption, GsmOption, Product } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) return fallback;
    const data = await response.json();
    if (Array.isArray(data) && data.length === 0 && Array.isArray(fallback) && fallback.length > 0) {
      return fallback;
    }
    return data;
  } catch {
    return fallback;
  }
}

export const api = {
  products: () => fetchJson<Product[]>("/products", products),
  gsmOptions: () => fetchJson<GsmOption[]>("/gsm-options", gsmOptions),
  colors: () => fetchJson<ColorOption[]>("/colors", colors),
  createProduct: async (product: Omit<Product, "id">) => {
    const response = await fetch(`${API_BASE}/admin/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    if (!response.ok) {
      throw new Error("Product could not be added.");
    }

    return response.json() as Promise<Product>;
  },
  adminLogin: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error("Invalid admin email or password.");
    }

    return response.json() as Promise<{ id: number; name: string; email: string; role: string }>;
  },
  createInquiry: async (payload: unknown) => {
    try {
      await fetch(`${API_BASE}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch {
      // WhatsApp remains the primary ordering path when backend is offline.
    }
  }
};
