<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Collection extends Model
{
    protected $collection = 'collections';
    
    protected $fillable = [
        'name',
        'slug',
        'description',
        'image',
        'start_date',
        'end_date',
        'status',
        'sort_order'
    ];

    public function products()
    {
        return $this->belongsToMany(Product::class, null, 'collection_ids', 'product_ids');
    }
}
