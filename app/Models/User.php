<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;

class User extends Authenticatable implements MustVerifyEmail
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;


    protected $dates = ['deleted_at'];

    protected $fillable = [
        'user_code',
        'name',
        'email',
        'phone',
        'image',
        'password',
        'status',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];


    //   Kiểm tra vai trò của người dùng.

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function isEmployee()
    {
        return $this->role === 'employee';
    }

    public function isUser()
    {
        return $this->role === 'user';
    }

    // Tạo quan hệ tới bảng review để truyền dữ liệu
    public function review()
    {
        return $this->hasMany(Reviews::class);
    }


    //   Quan hệ với Cart: Mỗi người dùng có thể có nhiều sản phẩm trong giỏ hàng.

    public function cartItems()
    {
        return $this->hasMany(Cart::class);
    }
    // quan hệ với bonusPoints
    public function bonusPoints()
    {
        return $this->hasOne(BonutsPoints::class);
    }

}
