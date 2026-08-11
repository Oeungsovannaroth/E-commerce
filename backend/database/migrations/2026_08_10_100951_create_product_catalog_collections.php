<?php

use Illuminate\Database\Migrations\Migration;
use MongoDB\Laravel\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    protected $connection = 'mongodb';

    public function up(): void
    {
        // 1. Categories
        Schema::create('categories', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('name');
            $collection->index('status');
            $collection->index('sort_order');
        });

        // 2. Subcategories
        Schema::create('subcategories', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('category_id');
            $collection->index('status');
        });

        // 3. Brands
        Schema::create('brands', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('name');
            $collection->index('status');
        });

        // 4. Products
        Schema::create('products', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->unique('sku');
            $collection->index('name');
            $collection->index('category_id');
            $collection->index('subcategory_id');
            $collection->index('brand_id');
            $collection->index('status');
            $collection->index('is_featured');
            $collection->index('is_new');
            $collection->index('is_bestseller');
            $collection->index('selling_price');
        });

        // 5. Product Images
        Schema::create('product_images', function (Blueprint $collection) {
            $collection->index('product_id');
        });

        // 6. Product Variants
        Schema::create('product_variants', function (Blueprint $collection) {
            $collection->unique('sku');
            $collection->index('product_id');
            // 'barcode' is unique when provided. MongoDB unique sparse index:
            $collection->unique('barcode', null, null, ['sparse' => true]);
        });

        // 7. Product Attributes
        Schema::create('product_attributes', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('type');
        });

        // 8. Attribute Values
        Schema::create('attribute_values', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('product_attribute_id');
        });

        // 9. Product Attribute Values
        Schema::create('product_attribute_values', function (Blueprint $collection) {
            $collection->index('product_variant_id');
            $collection->index('attribute_value_id');
        });

        // 10. Tags
        Schema::create('tags', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->unique('name');
        });

        // 11. Product Tags
        Schema::create('product_tags', function (Blueprint $collection) {
            $collection->index('product_id');
            $collection->index('tag_id');
        });

        // 12. Collections
        Schema::create('collections', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('status');
        });

        // 13. Product Collections
        Schema::create('product_collections', function (Blueprint $collection) {
            $collection->index('product_id');
            $collection->index('collection_id');
        });

        // 14. Product Bundles
        Schema::create('product_bundles', function (Blueprint $collection) {
            $collection->unique('slug');
            $collection->index('status');
        });

        // 15. Bundle Items
        Schema::create('bundle_items', function (Blueprint $collection) {
            $collection->index('bundle_id');
            $collection->index('product_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bundle_items');
        Schema::dropIfExists('product_bundles');
        Schema::dropIfExists('product_collections');
        Schema::dropIfExists('collections');
        Schema::dropIfExists('product_tags');
        Schema::dropIfExists('tags');
        Schema::dropIfExists('product_attribute_values');
        Schema::dropIfExists('attribute_values');
        Schema::dropIfExists('product_attributes');
        Schema::dropIfExists('product_variants');
        Schema::dropIfExists('product_images');
        Schema::dropIfExists('products');
        Schema::dropIfExists('brands');
        Schema::dropIfExists('subcategories');
        Schema::dropIfExists('categories');
    }
};
