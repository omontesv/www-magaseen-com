import { z } from 'zod'

export const productColorSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  hex: z.string().min(4),
})

export const productSizeSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  code: z.string().min(1),
  sortOrder: z.number().int(),
})

export const inventorySchema = z.object({
  quantity: z.number().int().min(0),
  reserved: z.number().int().min(0),
  available: z.number().int().min(0),
  trackInventory: z.boolean(),
})

export const productVariantSchema = z.object({
  id: z.string(),
  sku: z.string().min(1),

  color: productColorSchema.optional(),
  size: productSizeSchema.optional(),

  material: z.string().optional(),
  weightGsm: z.number().positive().optional(),

  price: z.number().min(0),
  compareAtPrice: z.number().min(0).optional(),

  inventory: inventorySchema,

  active: z.boolean(),
})

export const productImageSchema = z.object({
  id: z.string(),
  url: z.string(),
  alt: z.string(),
  sortOrder: z.number().int(),
  colorId: z.string().optional(),
})

export const productSchema = z.object({
  id: z.string(),
  slug: z.string().min(1),
  name: z.string().min(1),

  shortDescription: z.string().optional(),
  description: z.string().optional(),

  categoryId: z.string(),

  basePrice: z.number().min(0),
  currency: z.literal('MXN'),

  material: z.string().optional(),
  composition: z.string().optional(),
  weightGsm: z.number().positive().optional(),

  images: z.array(productImageSchema),
  variants: z.array(productVariantSchema),

  featured: z.boolean(),

  status: z.enum([
    'draft',
    'active',
    'inactive',
    'archived',
  ]),

  createdAt: z.string(),
  updatedAt: z.string(),
})