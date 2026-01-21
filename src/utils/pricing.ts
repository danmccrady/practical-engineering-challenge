/**
 * Calculate the final price after applying a discount
 * @param basePrice - The original price
 * @param discountPercent - The discount percentage (0-100)
 * @returns The final price after discount
 */
export function calculateDiscount(basePrice: number, discountPercent: number): number {

  let cleanDiscountPercent: number
  if (discountPercent >= 100) {
    cleanDiscountPercent = 100
  } else if (discountPercent <= 0) {
    cleanDiscountPercent = 0
  } else {
    cleanDiscountPercent = discountPercent
  }


  const discountAmount = basePrice * (cleanDiscountPercent / 100);
  return basePrice - discountAmount;
}
