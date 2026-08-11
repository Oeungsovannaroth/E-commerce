<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class ProductAttribute extends Model
{
    protected $collection = 'product_attributes';
    
    protected $fillable = [
        'name',
        'slug',
        'type',
        'status'
    ];

    public function values()
    {
        return $this->hasMany(AttributeValue::class);
    }
}
