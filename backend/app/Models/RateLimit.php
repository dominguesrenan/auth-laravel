<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RateLimit extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'ip_address',
        'endpoint',
        'request_type',
        'user_agent',
        'requests_count',
        'last_request_at',
        'max_requests',
        'time_window',
    ];

    protected $casts = [
        'last_request_at' => 'datetime',
        'requests_count' => 'integer',
        'max_requests' => 'integer',
        'time_window' => 'integer',
    ];

    /**
     * The user that owns the rate limit.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
