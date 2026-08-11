<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class CustomerProfile extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'customer_profiles';

    protected $fillable = [
        'user_id',
        'avatar',
        'date_of_birth',
        'gender',
        'bio',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
