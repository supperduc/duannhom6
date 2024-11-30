<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'product_id', 'color', 'size', 'quantity', 'price', 'total_price'
    ];

    /**
     * Quan hệ với bảng User.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Quan hệ với bảng Product.
     */
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Quan hệ với bảng Variant.
     */
    public function variant()
    {
        return $this->belongsTo(VariantProduct::class);
    }

    /**
     * Lấy tất cả các sản phẩm trong giỏ hàng của một người dùng theo user_id.
     *
     * @param int $userId
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public static function getCartByUserId($userId)
    {
        return self::where('user_id', $userId)->get();
    }
}
