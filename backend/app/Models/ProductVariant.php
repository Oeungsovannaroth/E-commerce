<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class ProductVariant extends Model
{
    protected $collection = 'product_variants';
    
    protected $fillable = [
        'product_id',
        'sku',
        'barcode',
        'price',
        'cost_price',
        'weight',
        'status'
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function attributeValues()
    {
        return $this->belongsToMany(AttributeValue::class, null, 'variant_ids', 'attribute_value_ids');
    }
}
