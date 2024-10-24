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
    public function loadListProduct(){
        $query = Product::query()
            ->orderBy('id')
            ->paginate(5);
        return $query;
    }

    public function insertDataProduct($params){
        $params['status'] = 1;
        $params['created_at'] = date('Y-m-d H:i:s');
        $res = Product::query()->create($params);
        return $res;
    }
    public function loadIdProduct($id){
        $query = Product::query()
            ->find($id);
        return $query;
    }
    public function updateDataProduct($params,$id){
        $res = Product::query()->find($id)
            ->update($params);
        return $res;
    }

    public function deleteDataProduct($id){
        $res = Product::query()->find($id)->delete();
        return $res;
    }
}
