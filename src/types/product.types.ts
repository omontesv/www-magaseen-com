export type ProductStatus =
  | 'draft'
  | 'active'
  | 'inactive'
  | 'archived'

export interface ProductColor {
  id: string
  name: string
  hex: string
}

export interface ProductSize {
  id: string
  name: string
  code: string
  sortOrder: number
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  sortOrder: number
  colorId?: string
}

export interface Inventory {
  quantity: number
  reserved: number
  available: number
  trackInventory: boolean
}

export interface ProductVariant {
  id: string
  sku: string

  color?: ProductColor
  size?: ProductSize

  material?: string
  weightGsm?: number

  price: number
  compareAtPrice?: number

  inventory: Inventory

  active: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  shortDescription?: string
  description?: string

  categoryId: string

  basePrice: number
  currency: 'MXN'

  material?: string
  composition?: string
  weightGsm?: number

  images: ProductImage[]
  variants: ProductVariant[]

  featured: boolean
  status: ProductStatus

  createdAt: string
  updatedAt: string
}