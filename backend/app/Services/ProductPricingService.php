<?php

namespace App\Services;

class ProductPricingService
{
    /**
     * Calculate the selling price of a product based on its price and discount.
     *
     * @param float $price
     * @param string $discountType
     * @param float $discountValue
     * @return float
     */
    public function calculateSellingPrice($price, $discountType, $discountValue)
    {
        if ($price < 0) {
            throw new \InvalidArgumentException("Price cannot be negative.");
        }

        if ($discountValue < 0) {
            throw new \InvalidArgumentException("Discount value cannot be negative.");
        }

        $sellingPrice = $price;

        switch ($discountType) {
            case 'percentage':
                if ($discountValue > 100) {
                    throw new \InvalidArgumentException("Percentage discount cannot exceed 100.");
                }
                $sellingPrice = $price - ($price * ($discountValue / 100));
                break;

            case 'fixed':
                $sellingPrice = $price - $discountValue;
                break;

            case 'none':
            default:
                $sellingPrice = $price;
                break;
        }

        if ($sellingPrice < 0) {
            return 0.00;
        }

        return round($sellingPrice, 2);
    }
}
