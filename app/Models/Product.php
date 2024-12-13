<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    use HasFactory, SoftDeletes;
    protected $table = "products";
    protected $fillable = [
        'id',
        'product_code',
        'name',
        'image',
        'price',
        'quantity',
        'short_description',
        'description',
        'view',
        'status',
        'is_hot',
        'category_id',
        'brand_id',
        'created_at',
        'updated_at',
        'deleted_at'
    ];
    protected $casts = [
        'image' => 'array' // Chuyển đổi JSON thành mảng
    ];
    protected $dates = ['deleted_at']; // Đảm bảo 'deleted_at' được định nghĩa
    public function variants()
    {
        return $this->hasMany(VariantProduct::class, 'product_id');
    }
    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }
    public function brand()
    {
        return $this->belongsTo(Brand::class, 'brand_id');
    }
    // Triển khai quan hệ với bảng order_items
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class, 'product_id', 'id');
    }
    
    // public function voucher() {
    //     return $this->hasMany(Voucher::class,'product_ids');
    // }

    // public function getThumbnailAttribute()
    // {
    //     $images = json_decode($this->image, true);

    //     if (is_array($images) && !empty($images) && Storage::disk('public')->exists('imgs/' . $images[0])) {
    //         return asset('storage/imgs/' . $images[0]);
    //     } else {
    //         return asset('storage/default.jpg'); // Default image if no image exists
    //     }
    // }

    // public function getThumbnailAttribute() {
    //     $images = $this->image; if (is_array($images) && !empty($images) && Storage::disk('public')->exists('imgs/' . $images[0])) {
    //         return asset('storage/imgs/' . $images[0]); // Lấy ảnh đầu tiên làm ảnh đại diện
    //         } else {
    //             return asset('storage/default.jpg'); // Ảnh mặc định nếu không có ảnh
    //             } }
}
