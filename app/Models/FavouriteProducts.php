<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FavouriteProducts extends Model
{
    use HasFactory;

    // Xóa mềm
    use SoftDeletes;
    protected $dates = ['delete_at'];
}
