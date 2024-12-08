<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'price',
        'total_price',
        'size',
        'color',
        'is_reviews'
    ];

    // Định nghĩa quan hệ với Order
    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id', 'id');
    }

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    // Quan hệ với bảng reviews
    public function reviews()
    {
        return $this->hasMany(Reviews::class, 'order_item_id', 'id');
    }
    public function items()
    {
        return $this->hasMany(OrderItem::class, 'order_id', 'id'); // Điều chỉnh tên bảng và khóa nếu cần
    }
}
