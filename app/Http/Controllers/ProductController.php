<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    //list-product
    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category', 'brand');
        //tìm kiếm theo name
        if ($request->has('name')) {
            $query->where('name', 'LIKE', '%' . $request->name . '%');
        }
        //tìm kiếm theo product_code
        if ($request->has('product_code')) {
            $query->where('product_code', 'LIKE', '%' . $request->product_code . '%');
        }
        // Lọc theo khoảng giá
        if ($request->has('price_min') && $request->has('price_max')) {
            $query->whereBetween('price', [$request->price_min, $request->price_max]);
        }
        //tìm kiếm theo is_hot
        if ($request->has('is_hot')) {
            $query->where('is_hot', 'LIKE', '%' . $request->is_hot . '%');
        }
        //tìm kiếm theo status
        if ($request->has('status')) {
            $query->where('status', $request->status );
        }
        // // Lọc theo created_at
        // if ($request->has('created_from') && $request->has('created_to')) {
        //     $query->whereBetween('created_at', [$request->created_from, $request->created_to]);
        // }
        // // Lọc theo updated_at
        // if ($request->has('updated_from') && $request->has('updated_to')) {
        //     $query->whereBetween('updated_at', [$request->updated_from, $request->updated_to]);
        // }
        //lọc theo category_id
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }
        //lọc theo brand_id
        if ($request->has('brand_id')) {
            $query->where('brand_id', $request->brand_id);
        }
        //phân trang
        // Kiểm tra tham số page
        if ($request->has('page') && $request->page > 0)
        {
            $listProduct = $query->paginate(10);
        } else
        {
            $listProduct = $query->get();
        }
        return response()->json($listProduct);
    }

    //random_product-code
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
    //add-product
    public function addProduct(Request $request)
    {
        $path = null;
        if ($request->hasFile('image')) {
            $img = $request->file('image');
            $newname = 'PRO_' . time() . '.' . $img->getClientOriginalExtension();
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
            'category_id' => $request->category_id,
            'brand_id' => $request->brand_id




        ];
        //add-data-product
        $product = Product::create($data);

        //add-variant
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

        return response()->json($product->load('variants', 'category','brand'));
    }

    //update-product
    public function updateProduct($id, Request $request)
    {


        $product = Product::find($id);
        $path = $product->image;

        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($product->image);
            $image = $request->file('image');
            $newname = 'PRO_' . time() . '.' . $image->getClientOriginalExtension();
            $path = $image->storeAs('images', $newname, 'public');
        } else {
            //nếu image=null thì thêm ảnh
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
            'category_id' => $request->category_id,
            'brand_id' => $request->brand_id


        ];
        $product->update($data);

        return response()->json($product->load('variants', 'category','brand'));
    }

    //delete-product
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

    //details-product
    public function getProductDetails($id)
    {
        $product = Product::with('variants', 'category','brand')->find($id);
        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }
        return response()->json($product);
    }

}
