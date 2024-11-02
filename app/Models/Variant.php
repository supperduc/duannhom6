<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Variant extends Model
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
        'sizes',
        'product_id'

    ];
    public function product() {
        return $this->belongsTo(Product::class,'product_id'); }
}
