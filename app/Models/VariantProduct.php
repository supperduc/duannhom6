<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VariantProduct extends Model
{
    use HasFactory;
    protected $table = "variant_products";
    protected $fillable = [
        'id',
        'image',
        'sale_price',
        'quantity',
        'stock',
        'color',
        'size',
        'product_id',

    ];
    public function product() {
        return $this->belongsTo(Product::class); }
}
