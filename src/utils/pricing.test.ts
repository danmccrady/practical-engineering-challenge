import { calculateDiscount } from './pricing';

describe('calculateDiscount', () => {
  it('should calculate discount correctly for valid percentages', () => {
    expect(calculateDiscount(100, 10)).toBe(90);
    expect(calculateDiscount(200, 25)).toBe(150);
  });

  it('should handle 0% discount', () => {
    expect(calculateDiscount(100, 0)).toBe(100);
  });

  it('should handle negative discounts', () => {
    expect(calculateDiscount(100, -123)).toBe(100);
    expect(calculateDiscount(100, -0)).toBe(100);
  });


  it('should handle >100 discounts', () => {
    expect(calculateDiscount(100, 150)).toBe(0);
    expect(calculateDiscount(11234, 12345)).toBe(0);
  });

  it('should handle exactly 100% discount', () => {
    expect(calculateDiscount(123, 100)).toBe(0);
  });

});
