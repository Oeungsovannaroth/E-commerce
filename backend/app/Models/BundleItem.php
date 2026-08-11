<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class BundleItem extends Model
{
    protected $collection = 'bundle_items';
    
    protected $fillable = [
        'bundle_id',
        'product_id',
        'quantity'
    ];

    public function bundle()
    {
        return $this->belongsTo(ProductBundle::class, 'bundle_id');
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
