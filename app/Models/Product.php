<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;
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
    public function variants() {
        return $this->hasMany(Variant::class,'product_id');
    }
    public function category()
    {
        return $this->belongsTo(Category::class,'category_id');
    }
    public function brand()
    {
        return $this->belongsTo(Brand::class,'brand_id');
    }
    // public function voucher() {
    //     return $this->hasMany(Voucher::class,'product_ids');
    // }
}
