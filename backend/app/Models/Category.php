<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Category extends Model
{
    protected $collection = 'categories';
    
    protected $fillable = [
        'name',
        'slug',
        'description',
        'image',
        'status',
        'sort_order'
    ];

    public function subcategories()
    {
        return $this->hasMany(Subcategory::class);
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
