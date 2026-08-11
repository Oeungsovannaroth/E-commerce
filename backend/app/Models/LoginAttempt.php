<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class LoginAttempt extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'login_attempts';

    protected $fillable = [
        'user_id',
        'email',
        'ip_address',
        'user_agent',
        'success',
        'failure_reason',
        'attempted_at',
    ];

    protected $casts = [
        'success' => 'boolean',
        'attempted_at' => 'datetime',
    ];
}
