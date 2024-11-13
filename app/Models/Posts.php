<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Posts extends Model
{
    use HasFactory;

    protected $dates = ['delete_at'];

    // Chỉ định bảng kết nối
    protected $table = 'posts';
    // Thiết lập kết nối tới các trường trong database
    protected $fillable = [
        'user_id',
        'title',
        'image',
        'content',
        'posting_date'
    ];

    // Tạo quan hệ tới bảng review để truyền dữ liệu
    public function review()
    {
        return $this->hasMany(Reviews::class);
    }
}
