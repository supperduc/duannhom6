<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Reviews extends Model
{
    use HasFactory;

    protected $dates = ['delete_at'];

    protected $table = 'reviews';
    protected $fillable = [
        'star',
        'content',
        'user_id',
        'post_id',
        'order_item_id',
    ];

    // Taọ quan hệ với các bảng để lấy dữ liệu
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function post()
    {
        return $this->belongsTo(Posts::class);
    }

    public function orderItem()
    {
        return $this->belongsTo(OrderItem::class, 'order_item_id', 'id');
    }
}
