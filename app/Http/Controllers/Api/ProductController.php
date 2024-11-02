<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function listProduct(Request $request)
    {
        $listProduct = Product::all();

        return response()->json($listProduct);
    }

    public function addPostProduct(Request $request)
    {
        $path = null;
        if ($request->hasFile('image')) {
            $img = $request->file('image');
            $newname = time() . '.' . $img->getClientOriginalExtension();
            $path = $img->storeAs('imgs', $newname, 'public');
        }
        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'view' => $request->view


        ];
        Product::create($data);

        return response()->json($data);
    }
    public function addProduct(Request $request)
    {
        $path = null;
        if ($request->hasFile('image')) {
            $img = $request->file('image');
            $newname = time() . '.' . $img->getClientOriginalExtension();
            $path = $img->storeAs('imgs', $newname, 'public');
        }
        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'view' => $request->view


        ];
        Product::create($data);

        return response()->json($data);
    }

    public function updateProduct($id, Request $request)
    {


        $product = Product::find($id);
        $path = $product->image;

        if ($request->hasFile('image')) {

            Storage::disk('public')->delete($product->image);

            $image = $request->file('image');
            $newname = time() . '.' . $image->getClientOriginalExtension();
            $path = $image->storeAs('images', $newname, 'public');
        }
        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'view' => $request->view,

        ];
        $product->update($data);

        return response()->json($data);
    }
    public function updatePutProduct(Request $request, $id)
    {


        $product = Product::find($id);
        $path = $product->image;
        


        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($product->image);
            $img = $request->file('image');
            $newname = time() . '.' . $img->getClientOriginalExtension();
            $path = $img->storeAs('imgs', $newname, 'public');
        }



        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => $path,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'view' => $request->view,

        ];

        $product->update($data);

        return response()->json($data);

    }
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
    public function getProductDetails($id)
    {
        $product = Product::with('variants')->find($id);
        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }
        return response()->json($product);
    }
}