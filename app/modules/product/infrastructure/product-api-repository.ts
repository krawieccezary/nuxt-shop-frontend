import type { Product, ProductRepository } from '../domain/product'

export class ProductApiRepository implements ProductRepository {
  async getProducts(): Promise<Product[]> {
    return await $fetch('/api/products')
  }

  async getProduct(id: string): Promise<Product> {
    return await $fetch(`/api/products/${id}`)
  }
}