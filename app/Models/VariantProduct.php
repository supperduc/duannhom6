<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VariantProduct extends Model
{
    use HasFactory;
    protected $fillable = [
        'id',
        'image',
        'sale_price',
        'quantity',
        'stock',
        'color',
        'sizes',
        'product_id',
    ];
}
