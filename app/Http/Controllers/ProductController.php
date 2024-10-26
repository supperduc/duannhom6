<?php

namespace App\Http\Controllers;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

   public function listProduct(Request $request){
    $listProduct = Product::all();
     if ($request->wantsJson()) {
            return response()->json(['message' => 'Product deleted successfully']);
        }

    return view('list-product')->with(
        ['listProduct' => $listProduct]
    );

   }
   public function addProduct(){
    return view('add-product');
   }
   public function addPostProduct(Request $request){
    $path = null;
    if($request->hasFile('image')){
        $img =$request->file('image');
        $newname=time() . '.' .$img->getClientOriginalExtension();
        $path=$img->storeAs('imgs', $newname, 'public');

    }
    $data = [
        'name' => $request->name,
        'product_code' => $request->product_code,
        'image'=>$path,
        'price' => $request->price,
        'is_hot' => $request->is_hot,
        'status' => $request->status,
        'view' => $request->view


    ];
    Product::create($data);
    if ($request->wantsJson()) {
        return response()->json(['message' => 'Product deleted successfully']);
    }
    return redirect()->route('products.listProduct');

}

    public function updateProduct($id){
        $product = Product::find($id);
        return view('update-product')->with(
            ['product' => $product]
        );
    }
    public function updatePutProduct($id, Request $request){


        $product = Product::find($id);
        $path = $product->image;

    if($request->hasFile('image')){

        Storage::disk('public')->delete($product->image);

        $image =$request->file('image');
        $newname=time() . '.' .$image->getClientOriginalExtension();
        $path=$image->storeAs('images', $newname, 'public');

    }
    $data = [
        'name' => $request->name,
        'product_code' => $request->product_code,
        'image'=>$path,
        'price' => $request->price,
        'is_hot' => $request->is_hot,
        'status' => $request->status,
        'view' => $request->view,

    ];
    $product->update($data);
    if ($request->wantsJson()) {
        return response()->json(['message' => 'Product deleted successfully']);
    }
    return redirect()->route('products.listProduct');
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
    if ($request->wantsJson()) {
        return response()->json(['message' => 'Product deleted successfully']);
    }
    return redirect()->route('products.listProduct');
}



}
