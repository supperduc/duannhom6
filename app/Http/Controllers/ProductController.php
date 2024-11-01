<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // Phương thức index để hiển thị danh sách sản phẩm
    public function index()
    {
        $products = Product::all();
        return view('product.index', compact('product'));
    }

    // Phương thức create để hiển thị form tạo sản phẩm
    public function create()
    {
        return view('product.create');
    }

    // Phương thức store để lưu sản phẩm mới
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'price' => 'required|numeric',
            'description' => 'nullable',
        ]);

        Product::create($request->all());
        return redirect()->route('product.index')->with('success', 'Sản phẩm được tạo thành công.');
    }

    // Phương thức show để hiển thị chi tiết sản phẩm
    public function show(Product $product)
    {
        return view('product.show', compact('product'));
    }

    // Phương thức edit để hiển thị form chỉnh sửa sản phẩm
    public function edit(Product $product)
    {
        return view('products.edit', compact('product'));
    }

    // Phương thức update để cập nhật sản phẩm
    public function update(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required',
            'price' => 'required|numeric',
            'description' => 'nullable',
        ]);

        $product->update($request->all());
        return redirect()->route('producs.index')->with('success', 'Sản phẩm được cập nhật thành công.');
    }

    // Phương thức destroy để xóa sản phẩm
    public function destroy(Product $product)
    {
        $product->delete();
        return redirect()->route('producs.index')->with('success', 'Sản phẩm đã được xóa.');
    }
}
