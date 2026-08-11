<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Brand extends Model
{
    protected $collection = 'brands';
    
    protected $fillable = [
        'name',
        'slug',
        'description',
        'logo',
        'website',
        'status',
        'sort_order'
    ];

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
