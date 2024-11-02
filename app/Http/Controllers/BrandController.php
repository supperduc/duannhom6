<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    public function index()
    {
        $brands = Brand::all();
        return view('brands.index', compact('brands'));
    }
    public function create()
    {
        return view('brands.create');
    }
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $imageName = time() . '.' . $request->image->extension();
        $request->image->move(public_path('images'), $imageName);

        Brand::create([
            'name' => $request->name,
            'image' => $imageName,
        ]);

        return redirect()->route('brands.index')->with('success', 'Thương hiệu đã được thêm.');
    }
    public function edit($id)
    {
        $brand = Brand::findOrFail($id);
        return view('brands.edit', compact('brand'));
    }
    public function update(Request $request, $id)
    {
        $brand = Brand::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        // Cập nhật tên
        $brand->name = $request->name;

        // Cập nhật ảnh nếu có
        if ($request->hasFile('image')) {
            // Xóa ảnh cũ nếu có
            if (file_exists(public_path('images/' . $brand->image))) {
                unlink(public_path('images/' . $brand->image));
            }

            $imageName = time() . '.' . $request->image->extension();
            $request->image->move(public_path('images'), $imageName);
            $brand->image = $imageName;
        }

        $brand->save();

        return redirect()->route('brands.index')->with('success', 'Thương hiệu đã được cập nhật.');
    }
    public function destroy($id)
    {
        $brand = Brand::findOrFail($id);

        // Xóa file ảnh nếu cần
        if (file_exists(public_path('images/' . $brand->image))) {
            unlink(public_path('images/' . $brand->image));
        }

        $brand->delete();

        return redirect()->route('brands.index')->with('success', 'Thương hiệu đã được xóa.');
    }
}
