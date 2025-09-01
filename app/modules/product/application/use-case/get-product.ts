import type { Product, ProductRepository } from '../../domain/product'

export class GetProduct {
  constructor(
    private productRepository: ProductRepository
  ) {}

  async execute(id: string): Promise<Product> {
    return this.productRepository.getProduct(id)
  }
}