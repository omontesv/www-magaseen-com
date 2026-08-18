export type PaymentStatus =
  | 'pending'
  | 'authorized'
  | 'paid'
  | 'failed'
  | 'cancelled'
  | 'refunded'

export interface Payment {
  id: string

  orderId: string

  provider: string
  providerPaymentId?: string

  status: PaymentStatus

  amount: number
  currency: 'MXN'

  createdAt: string
  updatedAt: string
}