import { GetProducts } from '@/modules/product/application/use-case/get-products'
import { GetProduct } from '@/modules/product/application/use-case/get-product'
import { ProductApiRepository } from '@/modules/product/infrastructure/product-api-repository'
import type { Product } from '@/modules/product/domain/product'

export const useProducts = () => {
  const productRepository = new ProductApiRepository()
  const getProductsUseCase = new GetProducts(productRepository)
  const getProductUseCase = new GetProduct(productRepository)

  const getAllProducts = () => useAsyncData<Product[]>('products', () => getProductsUseCase.execute())

  const getProductById = (id: string) => useAsyncData<Product>(`product-${id}`, () => getProductUseCase.execute(id))

  return {
    getAllProducts,
    getProductById,
  }
}
