<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Subcategory extends Model
{
    protected $collection = 'subcategories';
    
    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'image',
        'status',
        'sort_order'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
