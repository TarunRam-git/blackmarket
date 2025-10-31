import { Product } from './types';

const BASE_URL = 'https://fakestoreapi.com';

// Get all products
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Get single product by ID
export async function getProductById(id: number): Promise<Product | null> {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Product not found');
    return response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

// Get all categories
export async function getCategories(): Promise<string[]> {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// Get products by category
export async function getProductsByCategory(category: string): Promise<Product[]> {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch category products');
    return response.json();
  } catch (error) {
    console.error('Error fetching category products:', error);
    return [];
  }
}

// Search products (client-side filtering)
export function searchProducts(products: Product[], query: string): Product[] {
  return products.filter(product =>
    product.title.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase())
  );
}

// Filter by price range
export function filterByPrice(
  products: Product[],
  minPrice: number,
  maxPrice: number
): Product[] {
  return products.filter(product => product.price >= minPrice && product.price <= maxPrice);
}
