<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Voucher;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;


class VoucherController extends Controller
{
    //random
    protected function generateRandomVoucher($length = 8)
    {
        $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charactersLength = strlen($characters);
        $randomString = 'VOU-';
        for ($i = 0; $i < 3; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }
    // Xét voucher có phải đặc biệt không và hạn sử dụng
    public function isDeactive($voucher)
    {
        if ($voucher->is_special) {
            return $voucher->end_date < now();
        } else {
            return $voucher->end_date < now() || $voucher->limit <= 0;
        }
    }

    //cập nhật giá trị voucher nếu áp dụng điều kiện
    public function updateStatus($voucher)
    {
        //voucher lưu trạng thái
        if ($this->isDeactive($voucher)) {
            $voucher->status = 'deactive';
            $voucher->product_ids = null;
            $voucher->user_ids = null;
        } else {
            $voucher->status = 'active';
        }
    }
    //create-voucher
    public function createVoucher(Request $request)
    {
        // Tạo mã giảm giá ngẫu nhiên
        $discount_code = $this->generateRandomVoucher();

        // Lấy các `user_ids` và `product_ids` từ request và đảm bảo rằng chúng là mảng
        $user_ids = $request->input('user_ids', []);
        $product_ids = $request->input('product_ids', []);

        if (!is_array($user_ids)) {
            return response()->json(['message' => 'user_ids sai dinh dang'], 400);
        }

        if (!is_array($product_ids)) {
            return response()->json(['message' => 'product_ids sai dinh dang'], 400);
        }
        // Kiểm tra từng user_id có tồn tại
        foreach ($user_ids as $user_id) {
            if (!User::find($user_id)) {
                return response()->json(['message' => "User ID {$user_id} ko ton"], 400);
            }
        }
        // Kiểm tra từng product_id có tồn tại
        foreach ($product_ids as $product_id) {
            if (!Product::find($product_id)) {
                return response()->json(['message' => "Product ID {$product_id} ko ton"], 400);
            }
        }
        // Kiểm tra giới hạn và loại phần trăm
        if ($request->limit > 100) {
            return response()->json(['message' => 'Giới hạn voucher không được vượt quá 100'], 400);
        }
        if ($request->type === 'percent' && $request->value > 90) {
            return response()->json(['message' => 'Giá trị phần trăm không được vượt quá 90%'], 400);
        }
        // Kiểm tra ngày kết thúc
        $endDate = Carbon::parse($request->end_date);
        if ($endDate < now()) {
            return response()->json(['message' => 'Thời gian không hợp lệ'], 400);
        }


        // Tạo đối tượng Voucher với dữ liệu từ request và thêm discount_code
        $data = [
            // 'percent' => $request->input('percent'),
            'condition' => $request->condition,
            'status' => $request->status,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'limit' => $request->limit,
            'product_ids' => $request->product_ids,
            'user_ids' => $request->user_ids,
            'discount_code' => $discount_code,
            'type' => $request->type,
            'fixed' => $request->fixed,
            'value' => $request->value,
            'is_special' => $request->is_special,
        ];

        // Thêm dữ liệu vào bảng vouchers
        $voucher = Voucher::create($data);
        // Tạo đối tượng Voucher và cập nhật trạng thái
        $this->updateStatus($voucher);

        return response()->json($voucher, 200);
    }

    //     create ngắn gọn
    //     public function createVoucher(Request $request)
    // {
    //     // Lấy tất cả các giá trị từ request trừ discount_code
    //     $data = $request->except('discount_code');

    //     // Tạo mã giảm giá ngẫu nhiên
    //     $discount_code = $this->generateRandomVoucher();

    //     // Thêm mã giảm giá vào mảng dữ liệu
    //     $data['discount_code'] = $discount_code;

    //     // Tạo đối tượng Voucher
    //     $voucher = Voucher::create($data);

    //     return response()->json($voucher);
    // }


    //list-voucher
    public function listVoucher(Request $request)
    {
        // Kiểm tra quyền admin
        // if (auth()->user()->role !== 'admin') {
        //     return response()->json([
        //         'status' => 'error',
        //         'message' => 'Bạn không có quyền truy cập chức năng này',
        //     ], 403); // Forbidden
        // }

        $query = Voucher::query();

        // Danh sách các filters hợp lệ
        $filters = [
            'discount_code' => 'like',     // Tìm kiếm theo chuỗi
            'type' => '=',                // So sánh chính xác
            'status' => '=',              // So sánh chính xác
            // 'is_special' => '=',          // So sánh boolean
            // 'start_date' => '>=',         // Lọc từ ngày bắt đầu
            // 'end_date' => '<=',           // Lọc đến ngày kết thúc
            'limit' => 'like',
            'condition' => '=',
            'fixed' => '=',
            'value' => '=',

        ];

        // Áp dụng các filters
        foreach ($filters as $key => $operator) {
            if ($request->has($key)) {
                $value = $request->input($key);
                $query->where($key, $operator === 'like' ? 'like' : $operator, $operator === 'like' ? "%$value%" : $value);
            }
        }

        // Xử lý filter đặc biệt cho user_id (JSON field)
        if ($request->has('user_ids')) {
            $userIds = $request->input('user_ids');
            if (is_array($userIds)) {
                $query->where(function ($q) use ($userIds) {
                    foreach ($userIds as $userId) {
                        $q->orWhereJsonContains('user_ids', (int)$userId);
                    }
                });
            } else {
                $query->whereJsonContains('user_ids', (int)$userIds);
            }
        }


        //     // Lọc theo `user_ids` với dữ liệu dạng JSON hoặc chuỗi JSON
        // if ($request->has('user_ids')) {
        //     $userIds = $request->input('user_ids');

        //     if (is_array($userIds)) {
        //         // Nếu đầu vào là mảng
        //         $query->where(function ($query) use ($userIds) {
        //             foreach ($userIds as $userId) {
        //                 $query->orWhereJsonContains('user_ids', (int)$userId);
        //             }
        //         });
        //     } elseif (is_string($userIds)) {
        //         // Nếu đầu vào là chuỗi, chuyển thành mảng sau khi kiểm tra
        //         $userIds = json_decode($userIds, true);
        //         if (json_last_error() === JSON_ERROR_NONE && is_array($userIds)) {
        //             $query->where(function ($query) use ($userIds) {
        //                 foreach ($userIds as $userId) {
        //                     $query->orWhereJsonContains('user_ids', (int)$userId);
        //                 }
        //             });
        //         } else {
        //             // Nếu chuỗi không phải JSON hợp lệ, sử dụng explode
        //             $userIds = explode(',', $userIds);
        //             $query->where(function ($query) use ($userIds) {
        //                 foreach ($userIds as $userId) {
        //                     $query->orWhereJsonContains('user_ids', (int)trim($userId));
        //                 }
        //             });
        //         }
        //     }
        // }

        // Xử lý điều kiện lọc is_special
        if ($request->has('is_special')) {
            $isSpecial = filter_var($request->input('is_special'), FILTER_VALIDATE_BOOLEAN);
            $query->where('is_special', $isSpecial);
        }

        // Lọc theo start_date
        if ($request->has('start_from') && $request->has('start_to')) {
            $query->whereBetween('start_date', [$request->start_from, $request->start_to]);
        }
        // Lọc theo end_date
        if ($request->has('end_from') && $request->has('end_to')) {
            $query->whereBetween('end_date', [$request->end_from, $request->end_to]);
        }
        //phân trang
        if ($request->has('page') && $request->page > 0) {
            $listVoucher = $query->paginate(12);
        } else {
            $listVoucher = $query->get();
        }
        // Lấy các voucher từ query
        $vouchers = $query->get();
        // Tạo phản hồi với thông tin chi tiết của các user_ids
        $response = $vouchers->map(function ($voucher) {
            $userIds = is_array($voucher->user_ids) ? $voucher->user_ids : json_decode($voucher->user_ids, true);
            if (is_array($userIds)) {
                $users = User::whereIn('id', $userIds)->pluck('id');
                // Thêm thông tin người dùng vào phản hồi
                return [
                    'id' => $voucher->id,
                    'discount_code' => $voucher->discount_code,
                    'type' => $voucher->type,
                    'value' => $voucher->value,
                    'fixed' => $voucher->fixed,
                    'condition' => $voucher->condition,
                    'status' => $voucher->status,
                    'start_date' => $voucher->start_date,
                    'end_date' => $voucher->end_date,
                    'limit' => $voucher->limit,
                    'is_special' => $voucher->is_special,
                    'created_at' => $voucher->created_at,
                    'updated_at' => $voucher->updated_at,
                    'user_ids' => $users,
                    // Đây là nơi thêm thông tin người dùng
                ];
            }
            return [
                'id' => $voucher->id,
                'discount_code' => $voucher->discount_code,
                'type' => $voucher->type,
                'value' => $voucher->value,
                'fixed' => $voucher->fixed,
                'condition' => $voucher->condition,
                'status' => $voucher->status,
                'start_date' => $voucher->start_date,
                'end_date' => $voucher->end_date,
                'limit' => $voucher->limit,
                'is_special' => $voucher->is_special,
                'created_at' => $voucher->created_at,
                'updated_at' => $voucher->updated_at,
                'users' => [],
                // Trường hợp không có user_ids
            ];
        });

        return response()->json(['status' => 'success', 'data' => $response], 200);
    }

    //show-voucher
    public function show($id)
    {
        $voucher = Voucher::findOrFail($id);
        return response()->json($voucher, 200);
    }
    //update-voucher

    public function update(Request $request, $id)
    {
        // Tìm voucher theo id
        $voucher = Voucher::findOrFail($id);

        // Tăng giới hạn thời gian thực thi
        // set_time_limit(120); // 120 giây

        // show user trước khi truyền hoặc không truyền dữ liệu vào
        $user_ids = $request->has('user_ids') ? $request->input('user_ids') : $voucher->user_ids;
        // $product_ids = $request->has('product_ids') ? $request->input('product_ids') : $voucher->product_ids;
        // Kiểm tra giới hạn và loại phần trăm
        if ($request->limit > 100) {
            return response()->json(['message' => 'Giới hạn voucher không được vượt quá 100'], 400);
        }
        if ($request->type === 'percent' && $request->value > 90) {
            return response()->json(['message' => 'Giá trị phần trăm không được vượt quá 90%'], 400);
        }
        // Kiểm tra ngày kết thúc
        $endDate = Carbon::parse($request->end_date);
        if ($endDate < now()) {
            return response()->json(['message' => 'Thời gian không hợp lệ'], 400);
        }
        // Tạo đối tượng Voucher với dữ liệu từ request
        $data = [
            'condition' => $request->condition,
            'status' => $request->status,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'limit' => $request->limit,
            // 'product_ids' => $product_ids,
            'user_ids' => $user_ids,
            'discount_code' => $request->discount_code ?? $voucher->discount_code, // Giữ mã giảm giá cũ nếu không có mã mới
            'type' => $request->type,
            'fixed' => $request->fixed,
            'value' => $request->value,
            'is_special' => $request->is_special,
        ];

        //Chuyển đổi mảng thành chuỗi JSON nếu cần
        // if ($request->has('product_ids')) {
        //     $data['product_ids'] = json_encode($request->input('product_ids'));
        // }

        // if ($request->has('user_ids')) {
        //     $data['user_ids'] = json_encode($request->input('user_ids'));
        // }
        // Kiểm tra dữ liệu trước khi cập nhật
        // dd($data);



        // Cập nhật voucher với dữ liệu đã chỉnh sửa
        $voucher->update($data);
        // Tạo đối tượng Voucher và cập nhật trạng thái
        $this->updateStatus($voucher);

        return response()->json($voucher, 200);
    }

    //delete-voucher
    public function delete($id, Request $request)
    {
        $voucher = Voucher::find($id);
        if (!$voucher) {
            return response()->json(['message' => 'Voucher not found'], 404);
        }
        $voucher->delete();

        return response()->json($voucher, 200);
    }
    //danh sách các voucher mà một người dùng sở hữu khi họ mua sản phẩm và nhập voucher
    public function getUserVouchers()
    {
        // Lấy user_id của người dùng hiện tại
        $user_id = Auth::id();
        // Truy vấn danh sách voucher của người dùng
        $vouchers = Voucher::whereHas('users', function ($query) use ($user_id) {
            $query->where('user_id', $user_id);
        })->get();
        return response()->json($vouchers, 200);
    }
    //apply-voucher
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

    // Lấy tất cả sản phẩm chỉ bao gồm những sản phẩm đã xóa mềm
    public function getTrashedVoucher()
    {
        // Lấy tất cả sản phẩm chỉ bao gồm những sản phẩm đã xóa mềm
        $trashedVoucher = Voucher::onlyTrashed()->get();
        return response()->json($trashedVoucher);
    }



    //áp dụng voucher
    public function applyDiscount($voucher, $orderTotal)
    {
        // Kiểm tra điều kiện
        if ($voucher->status !== 'active' || $orderTotal < $voucher->condition) {
            return 0;
        }
        // Tính toán giảm giá
        if ($voucher->type == 'percent') {
            $percentDiscount = ($orderTotal * $voucher->value) / 100;
            // Sử dụng giá trị fixed làm giới hạn giảm giá tối đa
            return min($percentDiscount, $voucher->fixed);
        }
        // Giảm giá cố định
        elseif ($voucher->type == 'fixed') {
            // Giảm giá cố định
            $percentDiscount = $voucher->value;
            // Sử dụng giá trị fixed làm giới hạn giảm giá tối đa
            return min($percentDiscount, $voucher->fixed);
        }
        return 0;
    }

    //áp mã voucher
    public function applyVoucher(Request $request)
    {
        // Tìm voucher bằng mã discount_code từ request
        $voucher = Voucher::where('discount_code', $request->input('discount_code'))->first();

        // Nếu không tìm thấy voucher, trả về phản hồi 404
        if (!$voucher) {
            return response()->json(['message' => 'Voucher not found'], 404);
        }

        // Cập nhật trạng thái của voucher
        $this->updateStatus($voucher);

        // Nếu voucher đã hết hạn, trả về phản hồi 400
        if ($voucher->status === 'deactive') {
            return response()->json(['message' => 'Voucher is deactive'], 400);
        }

        // Lấy tổng số tiền của đơn hàng từ request
        $orderTotal = $request->input('order_price');

        // Tính toán số tiền giảm giá bằng phương thức applyDiscount
        $discount = $this->applyDiscount($voucher, $orderTotal);

        // Nếu không thể áp dụng voucher (giảm giá bằng 0), trả về phản hồi 400
        if ($discount === 0) {
            return response()->json(['message' => 'Voucher cannot be applied to this order'], 400);
        }



        // Lấy ID của người dùng từ request
        $userId = $request->input('user_id');

        // Giải mã user_ids từ JSON nếu cần
        $user_ids = $voucher->user_ids;
        if (!is_array($user_ids)) {
            $user_ids = json_decode($user_ids, true);
        }
        // Kiểm tra và đảm bảo user_ids là một mảng
        if (!is_array($user_ids)) {
            $user_ids = [];
        }

        // Kiểm tra nếu user_id tồn tại trong mảng user_ids
        if (!in_array($userId, $user_ids)) {
            // Nếu user_id không tồn tại trong user_ids, trả về phản hồi lỗi
            return response()->json(['message' => 'User khong duoc phep su dung voucher nay'], 403);
        }

        //Nếu đã thanh toán thì
        if ($request->input('is_order')) {

            // Giảm giới hạn sử dụng của voucher đi 1
            $voucher->limit -= 1;

            // Xóa user_id khỏi danh sách user_ids để user chỉ sử dụng mã đó 1 lần
            $user_ids = array_filter($user_ids, function ($id) use ($userId) {
                return $id != $userId;
            });
            $voucher->user_ids = array_values($user_ids); // Cập nhật user_ids
        }

        // Cập nhật trạng thái của voucher sau khi giảm limit
        $this->updateStatus($voucher);

        // Lưu lại voucher
        $voucher->save();

        // Trả về phản hồi thành công với số tiền giảm giá
        return response()->json(['discount' => $discount, 'remaining_user_ids' => $voucher->user_ids], 200);
    }

    //Add người dùng

    public function addUserToVoucher(Request $request)
    {
        // Lấy voucher_code từ request
        $voucherCode = $request->input('voucher_code');

        // Tìm voucher bằng voucher_code
        $voucher = Voucher::where('discount_code', $voucherCode)->first();
        if (!$voucher) {
            return response()->json(['error' => 'Voucher không tồn tại.'], 404);
        }

        // Kiểm tra trạng thái của voucher
        if ($voucher->status != 'active') {
            return response()->json(['error' => 'Voucher không hợp lệ hoặc đã hết hạn.'], 400);
        }

        // Kiểm tra điều kiện is_special và thao tác với trường limit nếu cần
        if (is_null($voucher->is_special) || $voucher->is_special == '0') {
            if ($voucher->limit <= 0) {
                return response()->json(['error' => 'Voucher đã đạt đến giới hạn sử dụng.'], 400);
            }
        }

        // Kiểm tra và lấy danh sách user_ids mới từ yêu cầu
        if (isset($request->user_ids) && is_array($request->user_ids)) {
            $newUserIds = $request->user_ids;
        } else {
            return response()->json(['error' => 'Dữ liệu user_ids không hợp lệ.'], 400);
        }

        // Lấy danh sách user_ids hiện tại từ voucher
        $userIds = $voucher->user_ids ?? [];

        // Mảng để lưu tên người dùng đã tồn tại
        $existingUserNames = [];

        // Kiểm tra từng user_id có tồn tại
        foreach ($newUserIds as $user_id) {
            $user = User::find($user_id);
            if (!$user) {
                return response()->json(['message' => "User  ID {$user_id} không tồn tại."], 400);
            }

            // Kiểm tra nếu user_id đã tồn tại trong voucher
            if (in_array($user_id, $userIds)) {
                $existingUserNames[] = $user->name; // Lưu tên người dùng
            } else {
                $userIds[] = $user_id; // Thêm user_id mới vào danh sách
            }
        }

        // Nếu có user_id đã tồn tại, trả về thông báo lỗi với tên người dùng
        if (!empty($existingUserNames)) {
            return response()->json(['error' => 'Người dùng ' . implode(', ', $existingUserNames) . ' đã được thêm vào voucher.'], 400);
        }

        // Cập nhật lại user_ids cho voucher
        $voucher->user_ids = $userIds;

        $voucher->save();

        return response()->json(['message' => 'Người dùng đã được thêm vào voucher thành công.', 'voucher' => $voucher], 200);
    }
}
