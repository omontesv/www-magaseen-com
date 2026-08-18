export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
  parentCategoryId?: string | null
  active: boolean
  sortOrder: number
}