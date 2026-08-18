import type {
  Product,
  ProductVariant,
} from './product.types'

export interface CartItem {
  id: string

  product: Product
  variant: ProductVariant

  quantity: number

  unitPrice: number
  subtotal: number
}

export interface Cart {
  id?: string
  items: CartItem[]

  subtotal: number
  discount: number
  shipping: number
  total: number

  currency: 'MXN'
}