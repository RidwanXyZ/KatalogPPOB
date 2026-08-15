import {
  addProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
  subscribeToProducts as firestoreSubscribeToProducts
} from '../firebase/firestore'

import type { Product } from '../types/product'

export async function fetchProducts(): Promise<Product[]> {
  return getProducts()
}

export async function fetchProduct(
  id: string
): Promise<Product | null> {
  return getProduct(id)
}

export async function createProduct(
  product: Omit<Product, 'id'>
): Promise<string> {
  return addProduct(product)
}

export async function editProduct(
  id: string,
  data: Partial<Omit<Product, 'id'>>
): Promise<void> {
  return updateProduct(id, data)
}

export async function removeProduct(
  id: string
): Promise<void> {
  return deleteProduct(id)
}

export function subscribeToProducts(
  callback: (products: Product[]) => void
): () => void {
  return firestoreSubscribeToProducts(callback)
}