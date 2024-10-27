<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BonutsPoints extends Model
{
    use HasFactory;

    // Xóa mềm
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    // Chỉ định bảng kết nối
    protected $table = 'bonuts_points';
    // Thiết lập kết nối tới các trường trong database
    protected $fillable = [
        'user_id',
        'total_points',
        'purchase_point',
        'star_point'
    ];
}
