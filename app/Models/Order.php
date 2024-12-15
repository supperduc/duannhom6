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
        'note',
        'address_id',
        'email',
        'user_id',
        'discount',
        'shipping',
        'order_price',

    ];
    // Định nghĩa quan hệ một-nhiều với OrderItem
    public function orderItem()
    {
        return $this->hasMany(OrderItem::class, 'order_id', 'id');
    }
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class, 'order_id', 'id');
    }

    public function address()
    {
        return $this->belongsTo(Address::class, 'address_id', 'id');
    }
    public function items()
    {
        return $this->hasMany(OrderItem::class, 'order_id', 'id'); // Điều chỉnh tên bảng và khóa nếu cần
    }
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
