<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Product extends Model
{
    protected $collection = 'products';
    
    protected $fillable = [
        'category_id',
        'subcategory_id',
        'brand_id',
        'name',
        'slug',
        'sku',
        'description',
        'short_description',
        'cost_price',
        'price',
        'discount_type',
        'discount_value',
        'selling_price',
        'weight',
        'status',
        'is_featured',
        'is_new',
        'is_bestseller',
        'meta_title',
        'meta_description'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function subcategory()
    {
        return $this->belongsTo(Subcategory::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function images()
    {
        return $this->hasMany(ProductImage::class);
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function tags()
    {
        return $this->belongsToMany(Tag::class, null, 'product_ids', 'tag_ids');
    }

    public function collections()
    {
        return $this->belongsToMany(Collection::class, null, 'product_ids', 'collection_ids');
    }

    public function bundleItems()
    {
        return $this->hasMany(BundleItem::class);
    }
}
