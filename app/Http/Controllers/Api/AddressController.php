<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Carbon\Carbon;
use App\Models\Order;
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
        $address =  Address::create($request->all());

        return response()->json($address, 201);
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
            'is_default' => 'sometimes|integer',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }
        // Nếu đang là mặc định và người dùng muốn đổi `is_default` về 0
        if ($address->is_default === 1 && $request->is_default === 0) {
            return response()->json(['message' => 'Cần ít nhất một địa chỉ mặc định'], 400);
        }

        // Nếu is_default là 1, cập nhật tất cả địa chỉ của user_id để đặt is_default thành 0
        if ($request->is_default === 1 && $address->is_default === 0) {
            Address::where('user_id', $address->user_id)->update(['is_default' => 0]);
        }

        // Cập nhật địa chỉ hiện tại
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
    public function updateOrderAddress(Request $request, $orderId)
    {
        $order = Order::find($orderId);

        // Kiểm tra xem đơn hàng có tồn tại không
        if (!$order) {
            return response()->json(['message' => 'Đơn hàng không tồn tại'], 404);
        }

        // Kiểm tra trạng thái đơn hàng
        if ($order->status !== 'donhangdadat') {
            return response()->json(['message' => 'Không thể thay đổi địa chỉ khi đơn hàng đã xác nhận'], 403);
        }

        // Kiểm tra thời gian đã quá 20 phút chưa
        $createdTime = Carbon::parse($order->created_at);
        $now = Carbon::now();
        if ($now->diffInMinutes($createdTime) > 20) {
            return response()->json(['message' => 'Thời gian thay đổi địa chỉ đã hết'], 403);
        }

        // Validate địa chỉ mới
        $validator = Validator::make($request->all(), [
            'recipient_name' => 'required|string|max:255',
            'phone_number' => 'required|string|max:20',
            'street_address' => 'required|string|max:255',
            'ward' => 'required|string|max:255',
            'district' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'is_default' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        // Lưu địa chỉ mới vào bảng `address`
        $address = Address::create([
            'user_id' => $order->user_id,
            'recipient_name' => $request->recipient_name,
            'phone_number' => $request->phone_number,
            'street_address' => $request->street_address,
            'ward' => $request->ward,
            'district' => $request->district,
            'city' => $request->city,
            'is_default' => $request->is_default ?? false,
        ]);

        return response()->json(['message' => 'Địa chỉ mới đã được cập nhật', 'address' => $address], 200);
    }
}
