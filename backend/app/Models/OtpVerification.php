<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class OtpVerification extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'otp_verifications';

    protected $fillable = [
        'user_id',
        'type',
        'identifier',
        'otp',
        'expires_at',
        'verified_at',
        'attempts',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'verified_at' => 'datetime',
        'attempts' => 'integer',
    ];
}
