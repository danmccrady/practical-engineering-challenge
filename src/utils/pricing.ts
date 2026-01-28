/**
 * Calculate the final price after applying a discount
 * @param basePrice - The original price
 * @param discountPercent - The discount percentage (0-100)
 * @returns The final price after discount
 */
export function calculateDiscount(basePrice: number, discountPercent: number): number {
  // BUG: Missing validation for discount percentage
  // This will cause incorrect calculations for discounts > 100
  if (discountPercent < 0) discountPercent = 0;
  if (discountPercent > 100) discountPercent = 100;

  console.log("Discount Percentage should be between 1 and 100.");
  console.log("Discount Percentage: ", discountPercent)
  const discountAmount = basePrice * (discountPercent / 100);
  console.log("Discount Amount is : ", discountAmount)
  const priceAfterDiscount = basePrice - discountAmount;
  console.log("Price after discount : ", priceAfterDiscount);
  return priceAfterDiscount;
}
