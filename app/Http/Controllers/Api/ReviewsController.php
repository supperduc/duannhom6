<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\Posts;
use App\Models\Product;
use App\Models\Reviews;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Validator;

class ReviewsController extends Controller
{
    public function index(Request $request)
    {
        $star = $request->input('star'); // Lấy số sao cần lọc từ request
        $product_id = $request->input('product_id'); // Lấy id sản phẩm cần

        // Lấy danh sách sản phẩm có bình luận (với lọc số sao nếu có)
        $products = Product::whereHas('orderItems.reviews', function ($query) use ($star) {
            if ($star) {
                $query->where('star', $star);
            }
        })
            ->when($product_id, function ($query) use ($product_id) {
                return $query->where('id', $product_id);
            })
            ->with(['orderItems.reviews' => function ($query) use ($star) {
                if ($star) {
                    $query->where('star', $star);
                }
                $query->select('id', 'star', 'content', 'created_at', 'order_item_id', 'user_id');
            }])
            ->paginate(5, ['id', 'name', 'product_code', 'image']); // Phân trang và lấy các trường cần thiết của sản phẩm

        // Định dạng dữ liệu trả về
        $data = $products->map(function ($product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'code' => $product->product_code,
                'image' => $product->image,
                'reviews' => $product->orderItems->flatMap(function ($orderItem) {
                    return $orderItem->reviews->map(function ($review) {
                        $user = $review->user;
                        return [
                            'id' => $review->id,
                            'star' => $review->star,
                            'content' => $review->content,
                            'created_at' => $review->created_at->format('d/m/Y H:i:s'),
                            'user' => [
                                'id' => $user->id,
                                'name' => $user->name, // Lấy tên người dùng
                                'avatar' => $user->image
                            ],
                        ];
                    });
                }),
            ];
        });

        // Trả về JSON response
        return response()->json([
            'status' => true,
            'message' => $star ? "Danh sách sản phẩm và bình luận theo số sao {$star}" : 'Danh sách sản phẩm và bình luận',
            'data' => $data,
            'pagination' => [
                'Trang hiện tại' => $products->currentPage(),
                'Trang cuối cùng' => $products->lastPage(),
                'Số sản phẩm mỗi trang' => $products->perPage() . ' sản phẩm',
                'Tông số sản phẩm' => $products->total() . ' sản phẩm',
            ],
        ], 200);
    }

    public function show($id)
    {
        try {
            $review = Reviews::query()->find($id);
            if ($review) {
                return response()->json($review);
            }
            return response()->json([
                'message' => 'Không tìm thấy đánh giá phù hợp !!!'
            ], Response::HTTP_NOT_FOUND);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage()
            ], Response::HTTP_EXPECTATION_FAILED);
        }
    }


    public function storeOrderItem(Request $request, $orderItemId)
    {
        // Validate dữ liệu nhập vào
        $validated = $request->validate([
            'star' => 'required|integer|min:1|max:5',
            'content' => 'required|string|max:255',
        ]);

        $userId = auth()->id();

        // Kiểm tra người dùng đã đăng nhập chưa
        $user = Auth::id();
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Bạn phải đăng nhập để đánh giá!!!'
            ], 401);
        }

        // Tìm order_item có tồn tại và có thể bình luận
        $orderItem = OrderItem::where('id', $orderItemId)
            ->whereHas('order', function ($query) use ($userId) {
                $query->where('user_id', $userId)
                    ->where('status', 'danhan'); // Trạng thái cho bình luận
            })
            ->first();

        // Khi chưa chuyển sang trạng thái dangia thì không được đánh giá 
        if ($orderItem == null) {
            return response()->json(['message' => 'Bạn không thể đánh giá cho đơn hàng này'], 403);
        }

        // Nếu đã có đánh giá thì không được đánh giá nữa
        if ($orderItem->is_reviews == 1) {
            return response()->json(['message' => 'Bạn đã đạnh giá cho đơn hàng này rồi'], 403);
        }

        // Tạo bản ghi mới và lưu vào biến
        $review = Reviews::create([
            'star' => $request->star,
            'content' => $request->content,
            'order_item_id' => $orderItemId,
            'user_id' => $userId,
        ]);

        // Cập nhật lại order_item là đã bình luận
        $orderItem->update(['is_reviews' => true]);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Bình luận thành công!',
            'data' => [
                'review_id' => $review->id,
                'star' => $review->star,
                'content' => $review->content,
                'order_item_id' => $review->order_item_id,
                'user_id' => $review->user_id,
                'created_at' => $review->created_at->toDateTimeString(), // Thêm thời gian tạo
            ]
        ], 201);
    }

    public function storePost(Request $request, $id)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'content' => ['max:500']
            ],
            [
                'content.max' => 'Nội dung bình luận không quá 500 ký tự'
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validate->errors()
            ], 442);
        }

        // Lấy bài viết từ ID trong URL
        $post = Posts::find($id); // $id từ URL
        if (!$post) {
            return response()->json([
                'status' => false,
                'message' => 'Bài viết không tồn tại!!!'
            ], 404);
        }

        // Kiểm tra người dùng đã đăng nhập chưa
        $user = Auth::id();
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Bạn phải đăng nhập để đánh giá!!!'
            ], 401);
        }

        // Tạo bản ghi mới và lưu vào biến
        $reviews = Reviews::create([
            'content' => $request->content,
            'post_id' => $post->id,
            'user_id' => $user,
        ]);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Bình luận thành công !!!',
            'data' => [
                'id' => $reviews->id,
                'content' => $reviews->content,
                'post_id' => $reviews->post_id,
                'user_id' => $reviews->user_id
            ]
        ], 201);
    }

    public function destroy($id)
    {
        $id = Reviews::query()->find($id);
        if ($id) {
            $id->delete();
            return response()->json([
                'status' => true,
                'message' => 'Xóa thành công !!!'
            ], Response::HTTP_OK);
        }
        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy đánh giá phù hợp !!!'
        ], Response::HTTP_NOT_FOUND);
    }
}
