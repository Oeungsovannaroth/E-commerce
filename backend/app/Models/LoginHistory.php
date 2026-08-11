<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class LoginHistory extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'login_histories';

    protected $fillable = [
        'user_id',
        'ip_address',
        'user_agent',
        'login_at',
        'logout_at',
        'success',
    ];

    protected $casts = [
        'login_at' => 'datetime',
        'logout_at' => 'datetime',
        'success' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
