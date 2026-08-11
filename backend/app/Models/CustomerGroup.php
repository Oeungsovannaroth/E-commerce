<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class CustomerGroup extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'customer_groups';

    protected $fillable = [
        'name',
        'description',
        'discount_percentage',
        'status',
    ];

    public function users()
    {
        return $this->hasMany(User::class, 'customer_group_id');
    }
}
