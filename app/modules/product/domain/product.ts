export interface Product {
  id: string
  name: string
  imageUrl: string
  description: string
  price: number
}

export interface ProductRepository {
  getProducts(): Promise<Product[]>

  getProduct(id: string): Promise<Product>
}