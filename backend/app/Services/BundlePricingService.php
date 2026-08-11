<?php

namespace App\Services;

use App\Models\Product;

class BundlePricingService
{
    /**
     * Validate bundle items and optionally calculate a suggested price.
     * The actual bundle price is set by the admin, but this service helps validate.
     *
     * @param array $items Array of ['product_id' => id, 'quantity' => qty]
     * @return float
     */
    public function calculateSuggestedBundlePrice(array $items)
    {
        $total = 0;

        foreach ($items as $item) {
            if ($item['quantity'] <= 0) {
                throw new \InvalidArgumentException("Bundle item quantity must be greater than zero.");
            }

            $product = Product::find($item['product_id']);
            if (!$product) {
                throw new \InvalidArgumentException("Invalid product ID in bundle: {$item['product_id']}");
            }

            // Use the product's calculated selling price
            $total += ($product->selling_price * $item['quantity']);
        }

        return round($total, 2);
    }

    /**
     * Calculate bundle final price based on bundle's own discount.
     */
    public function calculateBundleSellingPrice($basePrice, $discountType, $discountValue)
    {
        $pricingService = new ProductPricingService();
        return $pricingService->calculateSellingPrice($basePrice, $discountType, $discountValue);
    }
}
