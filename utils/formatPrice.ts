/**
 * Formats a price or price range for display
 */
export function formatPrice(style: { price: number; priceRange?: { min: number; max: number } }): string {
  if (style.priceRange) {
    return `KES ${style.priceRange.min.toLocaleString()} – ${style.priceRange.max.toLocaleString()}`
  }
  return `KES ${style.price.toLocaleString()}`
}

