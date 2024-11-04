<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Models\Voucher;

class VoucherController extends Controller
{
    public function createVoucher(Request $request)
    {

        $voucher = new Voucher($request->all());
        $voucher->save();

        return response()->json($voucher);
    }
    //create-voucher

    public function listVoucher(Request $request)
    {

        $query = Voucher::query();
        if ($request->has('discount_code')) {
            $query->where('discount_code', 'LIKE', '%' . $request->discount_code . '%');
        }
        $listVoucher = $query->paginate(10);

        return response()->json($listVoucher);
    }
    //list-voucher

    public function show($id)
    {
        $voucher = Voucher::findOrFail($id);
        return response()->json($voucher);
    }
    //show-voucher

    public function update(Request $request, $id)
    {
        $voucher = Voucher::findOrFail($id);
        $voucher->update($request->all());

        return response()->json($voucher);
    }
    //update-voucher

    public function delete($id)
    {
        $voucher = Voucher::findOrFail($id);
        $voucher->delete();

        return response()->json($voucher);
    }
    //delete-voucher

    // public function applyVoucher(Request $request, $productId)
    // {
    //     $voucher = Voucher::where('discount_code', $request->discount_code)->first();
    //     if (!$voucher || $voucher->end_date < now() || $voucher->status !== 'active') {
    //         return response()->json(['error' => 'Khong hop le']);
    //     }
    //     $product = Product::find($productId);
    //     if (!$product) {
    //         return response()->json(['error' => 'Khong thay san pham']);
    //     }
    //     if ($voucher->product_ids && !in_array($productId, $voucher->product_ids)) {
    //         return response()->json(['error' => 'Voucher khong ap dung cho san pham nay']);
    //     }
    //     $discount = ($product->price * $voucher->percent) / 100;
    //     $product->price -= $discount;
    //     $product->save();
    //     return response()->json($product);
    // }
    //apply-voucher
}
