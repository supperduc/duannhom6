<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    use HasFactory;
    protected $table = "Address";

    protected $fillable =
    [
        'id',
        'user_id',
        'recipient_name',
        'phone_number',
        'street_address',
        'ward',
        'district',
        'city',
        'is_default',
    ];

    // Trả về địa chỉ đầy đủ
    public function getFullAddress()
    {
        return  $this->district . ', ' . $this->city;
        // return  $this->street_address . ', ' . $this->district . ', ' . $this->city;
    }

    public function order()
    {
        return $this->hasMany(Order::class);
    }
}
