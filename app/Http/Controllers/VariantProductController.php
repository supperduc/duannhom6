<?php

namespace App\Http\Controllers;

use App\Models\VariantProduct;
use Illuminate\Http\Request;

class VariantProductController extends Controller
{
    // Hiển thị danh sách biến thể
    public function index()
    {
        $variants = VariantProduct::all();
        return view('variants.index', compact('variants'));
    }

    // Hiển thị form tạo mới biến thể
    public function create()
    {
        return view('variants.create');
    }

    // Lưu biến thể mới
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'nullable|image',
            'sale_price' => 'required|numeric',
            'quantity' => 'required|integer',
            'stock' => 'required|integer',
            'color' => 'required|string',
            'sizes' => 'required|string',
            'product_id' => 'required|integer|exists:products,id',
        ]);
    
        $variant = new VariantProduct($request->all());
    
        // Kiểm tra và lưu ảnh vào storage/app/public/images
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('images', 'public'); // Lưu vào storage/app/public/images
            $variant->image = $path; // Lưu đường dẫn vào cơ sở dữ liệu
        }
    
        $variant->save();
    
        return redirect()->route('variants.index')->with('success', 'Biến thể đã được thêm thành công.');
    }
    

    // Hiển thị form chỉnh sửa biến thể
    public function edit($id)
    {
        $variant = VariantProduct::findOrFail($id);
        return view('variants.edit', compact('variant'));
    }

    // Cập nhật biến thể
    public function update(Request $request, $id)
    {
        $request->validate([
            'image' => 'nullable|image',
            'sale_price' => 'required|numeric',
            'quantity' => 'required|integer',
            'stock' => 'required|integer',
            'color' => 'required|string',
            'sizes' => 'required|string',
            'product_id' => 'required|integer|exists:products,id',
        ]);
    
        $variant = VariantProduct::findOrFail($id);
        $variant->fill($request->all());
    
        // Kiểm tra và lưu ảnh vào storage/app/public/images
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('images', 'public'); // Lưu vào storage/app/public/images
            $variant->image = $path; // Cập nhật đường dẫn vào cơ sở dữ liệu
        }
    
        $variant->save();
    
        return redirect()->route('variants.index')->with('success', 'Biến thể đã được cập nhật thành công.');
    }
    

    // Xóa biến thể
    public function destroy($id)
    {
        $variant = VariantProduct::findOrFail($id);
        $variant->delete();
        return redirect()->route('variants.index')->with('success', 'Biến thể đã được xóa thành công.');
    }
}
