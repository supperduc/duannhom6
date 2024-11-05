<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category','brand');
        if ($request->has('product_code')) {
            $query->where('product_code', 'LIKE', '%' . $request->product_code . '%');
        }
        //tìm kiếm theo product_code
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }
        //lọc theo category_id
        if ($request->has('brand_id')) {
            $query->where('brand_id', $request->brand_id);
        }
        //lọc theo brand_id
        $listProduct = $query->paginate(10);
        return response()->json($listProduct);
    }
    //list-product

    protected function generateRandomProductCode($length = 8)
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
        //add-data-product
        // if ($request->has('variants')) {
        //     foreach ($request->input('variants') as $index => $variantData) {
        //         $variantImagePath = null;
        //         if ($request->hasFile("variants.$index.image")) {
        //             $variantImage = $request->file("variants.$index.image");
        //             $variantNewName = time() . '_' . uniqid() . '.' . $variantImage->getClientOriginalExtension();
        //             $variantImagePath = $variantImage->storeAs('variant_imgs', $variantNewName, 'public');
        //             $variantData['image'] = $variantImagePath;
        //         }
        //         $variantData['product_id'] = $product->id;
        //         Variant::create($variantData);
        //     }
        // }
        //add-variant
        return response()->json($product->load('variants', 'category'));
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
            'product_code' => $request->product_code,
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
