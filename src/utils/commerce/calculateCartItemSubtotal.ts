export function calculateCartItemSubtotal(
  unitPrice: number,
  quantity: number,
): number {
  if (quantity <= 0) {
    return 0
  }

  return unitPrice * quantity
}