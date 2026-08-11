<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class AttributeValue extends Model
{
    protected $collection = 'attribute_values';
    
    protected $fillable = [
        'product_attribute_id',
        'value',
        'slug',
        'sort_order'
    ];

    public function attribute()
    {
        return $this->belongsTo(ProductAttribute::class, 'product_attribute_id');
    }

    public function variants()
    {
        return $this->belongsToMany(ProductVariant::class, null, 'attribute_value_ids', 'variant_ids');
    }
}
