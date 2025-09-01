import type { Product, ProductRepository } from '../../domain/product';

export class GetProducts {
  constructor(
    private productRepository: ProductRepository
  ) {}

  async execute(): Promise<Product[]> {
    return await this.productRepository.getProducts()
  }
}