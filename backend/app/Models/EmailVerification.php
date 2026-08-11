<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class EmailVerification extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'email_verifications';

    protected $fillable = [
        'user_id',
        'email',
        'token',
        'expires_at',
        'verified_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'verified_at' => 'datetime',
    ];
}
