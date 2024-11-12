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
        'product_id',
        'post_id'
    ];

    // Taọ quan hệ với các bảng để lấy dữ liệu
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function post()
    {
        return $this->belongsTo(Posts::class);
    }
}
