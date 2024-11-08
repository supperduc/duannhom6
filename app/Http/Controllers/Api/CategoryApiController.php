<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class CategoryApiController extends Controller
{
    private $apiUrl;
    private $apiKey;

    public function __construct()
    {
        $this->apiUrl = env('API_BASE_URL') . '/categories';
        $this->apiKey = env('API_KEY');
    }

    // Lấy danh sách danh mục của user
    public function index($user_id)
    {
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
            'Accept' => 'application/json',
        ])->get("{$this->apiUrl}?user_id={$user_id}");

        if ($response->successful()) {
            $categories = $response->json();
            return response()->json($categories);
        } else {
            return response()->json(['error' => 'Không thể lấy danh sách danh mục cho user này'], 400);
        }
    }

    // Tạo danh mục mới cho user
    public function store(Request $request, $user_id)
    {
        $request->validate([
            'name' => 'required|max:100',
            'slug' => 'required|unique:categories|max:100',
        ]);

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->post($this->apiUrl, [
            'user_id' => $user_id,
            'name' => $request->name,
            'slug' => $request->slug,
        ]);

        if ($response->successful()) {
            return response()->json(['success' => 'Danh mục được tạo thành công.']);
        } else {
            return response()->json(['error' => 'Không thể tạo danh mục mới cho user này.'], 400);
        }
    }

    // Xem chi tiết danh mục của user
    public function show($user_id, $id)
    {
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->get("{$this->apiUrl}/{$id}?user_id={$user_id}");

        if ($response->successful()) {
            $category = $response->json();
            return response()->json($category);
        } else {
            return response()->json(['error' => 'Không thể lấy chi tiết danh mục cho user này.'], 400);
        }
    }

    // Cập nhật danh mục cho user
    public function update(Request $request, $user_id, $id)
    {
        $request->validate([
            'name' => 'required|max:100',
            'slug' => 'required|max:100|unique:categories,slug,' . $id,
        ]);

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->put("{$this->apiUrl}/{$id}", [
            'user_id' => $user_id,
            'name' => $request->name,
            'slug' => $request->slug,
        ]);

        if ($response->successful()) {
            return response()->json(['success' => 'Danh mục được cập nhật thành công.']);
        } else {
            return response()->json(['error' => 'Không thể cập nhật danh mục cho user này.'], 400);
        }
    }

    // Xóa danh mục của user
    public function destroy($user_id, $id)
    {
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->delete("{$this->apiUrl}/{$id}?user_id={$user_id}");

        if ($response->successful()) {
            return response()->json(['success' => 'Danh mục đã được xóa thành công.']);
        } else {
            return response()->json(['error' => 'Không thể xóa danh mục cho user này.'], 400);
        }
    }
}
