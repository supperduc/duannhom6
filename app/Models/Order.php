<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\OrderItem;

class Order extends Model
{
    use HasFactory;
    protected $fillable = [
        'id',
        'order_code',
        'status',
        'payment_method',
        'name',
        'phone',
        'address',
        'user_id',
        'discount_id',
        'order_price',

    ];
    // Định nghĩa quan hệ một-nhiều với OrderItem
    public function orderItem()
    {
        return $this->hasMany(OrderItem::class, 'order_id');
    }
}
