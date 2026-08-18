export interface Customer {
  id: string

  firstName: string
  lastName: string

  email: string
  phone?: string

  createdAt: string
  updatedAt: string
}

export interface Address {
  id: string

  customerId?: string

  firstName: string
  lastName: string

  street: string
  exteriorNumber: string
  interiorNumber?: string

  neighborhood?: string
  city: string
  state: string
  postalCode: string

  country: 'MX'

  phone?: string

  isDefault?: boolean
}