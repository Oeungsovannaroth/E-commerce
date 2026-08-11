<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Tag extends Model
{
    protected $collection = 'tags';
    
    protected $fillable = [
        'name',
        'slug',
        'description',
        'status'
    ];

    public function products()
    {
        return $this->belongsToMany(Product::class, null, 'tag_ids', 'product_ids');
    }
}
