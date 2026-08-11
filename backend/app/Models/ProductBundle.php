<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class ProductBundle extends Model
{
    protected $collection = 'product_bundles';
    
    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'discount_type',
        'discount_value',
        'status',
        'start_date',
        'end_date'
    ];

    public function bundleItems()
    {
        return $this->hasMany(BundleItem::class, 'bundle_id');
    }
}
