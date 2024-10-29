<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Reviews extends Model
{
    use HasFactory;

    use SoftDeletes;
    protected $dates = ['delete_at'];

    protected $table = 'reviews';
    protected $fillable = [
        'star',
        'content',
        'user_id',
        'product_id',
    ];
}
