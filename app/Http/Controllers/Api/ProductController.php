<?php

namespace App\Http\Controllers\Api;

use App\Models\Category;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category', 'brand');
        if ($request->has('name')) {
            $query->where('name', 'LIKE', '%' . $request->name . '%');
        }
        //tìm kiếm theo name
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }
        //lọc theo category_id
        if ($request->has('brand_id')) {
            $query->where('brand_id', $request->brand_id);
        }
        //lọc theo brand_id
        if ($request->has('page') && $request->page > 0) { 
            $listProduct = $query->paginate(12); 
        } else $listProduct = $query->get();
        return response()->json($listProduct);
    }
    //list-product

    protected function generateRandomProductCode()
    {
        $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charactersLength = strlen($characters);
        $randomString = 'PRO-';
        for ($i = 0; $i < 3; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }
    //random_product-code
    public function addProduct(Request $request)
    {
        $path = null;
        if ($request->hasFile('image')) {
            $img = $request->file('image');
            $newname = time() . '.' . $img->getClientOriginalExtension();
            $path = $img->storeAs('imgs', $newname, 'public');
        }
        $productCode = $this->generateRandomProductCode();
        $data = [
            'name' => $request->name,
            'product_code' => $productCode,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'description' => $request->description,
            'short_description' => $request->short_description,
            'category_id' => $request->category_id
        ];

        $product = Product::create($data);

        return response()->json($product, 200);
    }
    //add-product

    public function updateProduct($id, Request $request)
    {


        $product = Product::find($id);
        $path = $product->image;

        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($product->image);
            $image = $request->file('image');
            $newname = time() . '.' . $image->getClientOriginalExtension();
            $path = $image->storeAs('images', $newname, 'public');
        } else {
            if ($request->hasFile('image')) {
                $img = $request->file('image');
                $newname = time() . '.' . $img->getClientOriginalExtension();
                $path = $img->storeAs('imgs', $newname, 'public');
            }
        }
        $data = [
            'name' => $request->name,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'description' => $request->description,
            'short_description' => $request->short_description,
            'category_id' => $request->category_id
        ];
        $product->update($data);

        return response()->json($product->load('variants', 'category'));
    }
    //update-product

    public function delete($id, Request $request)
    {
        $product = Product::find($id);
        if ($product) {
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }
            $product->delete();
        }

        return response()->json($product);
    }
    //delete-product

    public function getProductDetails($id)
    {
        $product = Product::with('variants', 'category')->find($id);
        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }
        return response()->json($product);
    }
    //details-product
}
