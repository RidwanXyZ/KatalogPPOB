import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore'

import { db } from './config'
import type { Product } from '../types/product'

export const productsCollection = collection(db, 'products')

export async function getProducts(): Promise<Product[]> {
  const snapshot = await getDocs(productsCollection)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...(document.data() as Omit<Product, 'id'>)
  }))
}

export async function getProduct(
  id: string
): Promise<Product | null> {
  const reference = doc(db, 'products', id)
  const snapshot = await getDoc(reference)

  if (!snapshot.exists()) {
    return null
  }

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<Product, 'id'>)
  }
}

export async function addProduct(
  data: Omit<Product, 'id'>
): Promise<string> {
  const reference = await addDoc(productsCollection, data)

  return reference.id
}

export async function updateProduct(
  id: string,
  data: Partial<Omit<Product, 'id'>>
): Promise<void> {
  const reference = doc(db, 'products', id)

  await updateDoc(reference, data)
}

export async function deleteProduct(
  id: string
): Promise<void> {
  const reference = doc(db, 'products', id)

  await deleteDoc(reference)
}

export function subscribeToProducts(
  callback: (products: Product[]) => void
): () => void {
  return onSnapshot(productsCollection, (snapshot) => {
    const products: Product[] = snapshot.docs.map((document) => ({
      id: document.id,
      ...(document.data() as Omit<Product, 'id'>)
    }))

    callback(products)
  })
}