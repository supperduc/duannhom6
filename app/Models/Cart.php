<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'product_id', 'variant_id', 'size', 'quantity', 'price', 'total_price'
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
        return $this->belongsTo(Variant::class);
    }
}