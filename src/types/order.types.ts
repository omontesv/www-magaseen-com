export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export interface OrderItem {
  id: string

  productId: string
  variantId: string

  productName: string
  variantName: string

  sku: string

  quantity: number
  unitPrice: number
  subtotal: number
}

export interface Order {
  id: string
  orderNumber: string

  customerId?: string

  status: OrderStatus

  items: OrderItem[]

  subtotal: number
  discount: number
  shipping: number
  total: number

  currency: 'MXN'

  createdAt: string
  updatedAt: string
}