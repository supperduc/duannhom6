<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FavouriteProduct extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['user_id', 'product_id', 'variant_products_id',];
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
    public function variantProduct()
    {
        return $this->belongsTo(VariantProduct::class, 'variant_products_id');
    }
}
