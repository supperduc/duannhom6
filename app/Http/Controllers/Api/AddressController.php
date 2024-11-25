<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AddressController extends Controller
{
    // Lấy danh sách địa chỉ
    public function index(Request $request)
    {
        $query = Address::query();
        $addresses = $query->get();
        return response()->json($addresses, 200);
    }

    // Thêm mới địa chỉ
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|integer|exists:users,id',
            'recipient_name' => 'required|string|max:255',
            'phone_number' => 'required|string|max:15',
            'street_address' => 'required|string|max:255',
            // 'ward' => 'required|string|max:255',
            'district' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'is_default' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        // Nếu is_default là 1, cập nhật tất cả địa chỉ của user_id để đặt is_default thành 0
        if ($request->is_default == 1) {
            Address::where('user_id', $request->user_id)->update(['is_default' => 0]);
        }

        // Tạo địa chỉ mới
        Address::create($request->all());

        // Lấy tất cả địa chỉ của user_id
        $addresses = Address::where('user_id', $request->user_id)->get();

        return response()->json($addresses, 201);
    }
    // Lấy chi tiết địa chỉ


    // Cập nhật địa chỉ
    public function update(Request $request, $id)
    {
        $address = Address::find($id);

        if (!$address) {
            return response()->json(['message' => 'Địa chỉ không tồn tại'], 404);
        }

        $validator = Validator::make($request->all(), [
            'recipient_name' => 'sometimes|required|string|max:255',
            'phone_number' => 'sometimes|required|string|max:15',
            'street_address' => 'sometimes|required|string|max:255',
            // 'ward' => 'sometimes|required|string|max:255',
            'district' => 'sometimes|required|string|max:255',
            'city' => 'sometimes|required|string|max:255',
            'is_default' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $address->update($request->all());

        return response()->json($address, 200);
    }

    // Xóa địa chỉ
    public function destroy($id)
    {
        $address = Address::find($id);

        if (!$address) {
            return response()->json(['message' => 'Địa chỉ không tồn tại'], 404);
        }

        $address->delete();

        return response()->json(['message' => 'Xóa địa chỉ thành công'], 200);
    }
    public function show($user_id)
    {
        $addresses = Address::where('user_id', $user_id)->get();

        if ($addresses->isEmpty()) {
            return response()->json(['message' => 'Không tìm thấy địa chỉ cho người dùng này'], 200);
        }

        return response()->json($addresses, 200);
    }
}
