<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Voucher extends Model
{
    use HasFactory;

    protected $fillable = [
        'id',
        'discount_code',
        'percent',
        'condition',
        'status',
        'start_date',
        'end_date',
        'limit',
        'product_ids',
        'user_ids',
        'created_at',
        'updated_at'
    ];
    protected $casts = [ 'product_ids' => 'array', 'user_ids' => 'array', ];
}

