<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Subcategory;
use App\Models\Brand;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\AttributeValue;
use App\Services\ProductPricingService;
use Illuminate\Support\Str;

class CatalogSeeder extends Seeder
{
    public function run(ProductPricingService $pricingService): void
    {
        // 1. Categories
        $electronics = Category::create(['name' => 'Electronics', 'slug' => 'electronics', 'status' => 'active']);
        $fashion = Category::create(['name' => 'Fashion', 'slug' => 'fashion', 'status' => 'active']);
        $home = Category::create(['name' => 'Home & Living', 'slug' => 'home-living', 'status' => 'active']);

        // 2. Subcategories
        $smartphones = Subcategory::create(['category_id' => $electronics->_id, 'name' => 'Smartphones', 'slug' => 'smartphones', 'status' => 'active']);
        $laptops = Subcategory::create(['category_id' => $electronics->_id, 'name' => 'Laptops', 'slug' => 'laptops', 'status' => 'active']);
        $tshirts = Subcategory::create(['category_id' => $fashion->_id, 'name' => 'T-Shirts', 'slug' => 't-shirts', 'status' => 'active']);
        $shoes = Subcategory::create(['category_id' => $fashion->_id, 'name' => 'Shoes', 'slug' => 'shoes', 'status' => 'active']);

        // 3. Brands
        $apple = Brand::create(['name' => 'Apple', 'slug' => 'apple', 'status' => 'active']);
        $samsung = Brand::create(['name' => 'Samsung', 'slug' => 'samsung', 'status' => 'active']);
        $nike = Brand::create(['name' => 'Nike', 'slug' => 'nike', 'status' => 'active']);
        $adidas = Brand::create(['name' => 'Adidas', 'slug' => 'adidas', 'status' => 'active']);

        // 4. Attributes
        $color = ProductAttribute::create(['name' => 'Color', 'slug' => 'color', 'type' => 'select', 'status' => 'active']);
        $size = ProductAttribute::create(['name' => 'Size', 'slug' => 'size', 'type' => 'select', 'status' => 'active']);
        $storage = ProductAttribute::create(['name' => 'Storage', 'slug' => 'storage', 'type' => 'select', 'status' => 'active']);

        // 5. Attribute Values
        AttributeValue::create(['product_attribute_id' => $color->_id, 'value' => 'Black', 'slug' => 'color-black']);
        AttributeValue::create(['product_attribute_id' => $color->_id, 'value' => 'White', 'slug' => 'color-white']);
        AttributeValue::create(['product_attribute_id' => $size->_id, 'value' => 'M', 'slug' => 'size-m']);
        AttributeValue::create(['product_attribute_id' => $size->_id, 'value' => 'L', 'slug' => 'size-l']);
        AttributeValue::create(['product_attribute_id' => $storage->_id, 'value' => '128GB', 'slug' => 'storage-128gb']);
        AttributeValue::create(['product_attribute_id' => $storage->_id, 'value' => '256GB', 'slug' => 'storage-256gb']);

        // 6. Products
        $price = 999.00;
        Product::create([
            'name' => 'iPhone 15 Pro',
            'slug' => 'iphone-15-pro',
            'sku' => 'IP15P-BLK-128',
            'category_id' => $electronics->_id,
            'subcategory_id' => $smartphones->_id,
            'brand_id' => $apple->_id,
            'description' => 'The latest iPhone 15 Pro.',
            'short_description' => 'A17 Pro chip, Titanium design.',
            'cost_price' => 700.00,
            'price' => $price,
            'discount_type' => 'none',
            'discount_value' => 0,
            'selling_price' => $pricingService->calculateSellingPrice($price, 'none', 0),
            'status' => 'active',
            'is_featured' => true
        ]);

        $price2 = 50.00;
        Product::create([
            'name' => 'Nike Air T-Shirt',
            'slug' => 'nike-air-tshirt',
            'sku' => 'NK-AIR-TSHIRT',
            'category_id' => $fashion->_id,
            'subcategory_id' => $tshirts->_id,
            'brand_id' => $nike->_id,
            'description' => 'Comfortable cotton t-shirt.',
            'short_description' => 'Classic Nike tee.',
            'cost_price' => 15.00,
            'price' => $price2,
            'discount_type' => 'percentage',
            'discount_value' => 10,
            'selling_price' => $pricingService->calculateSellingPrice($price2, 'percentage', 10),
            'status' => 'active',
            'is_featured' => false
        ]);
    }
}
