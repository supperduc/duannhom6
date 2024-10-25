@extends('layouts.default')
@section('title')
    @parent
    Thêm mới
@endsection
@section('content')
<div class="p-4" style="min-height: 800px;">
    <form action="{{ route('products.addPostProduct') }}" method="POST" enctype="multipart/form-data">
        @csrf
        <div class="mb-3">
            Tên sản phẩm:
            <input type="text" name="name" class="form-control">
        </div>
        <div class="mb-3">
            Mã sản phẩm:
            <input type="text" name="product_code" class="form-control">
        </div>
        <div class="mb-3">
            Hình ảnh:
            <input type="file" name="image" class="form-control">
        </div>
        <div class="mb-3">
            Giá:
            <input type="number" name="price" class="form-control">
        </div>
        <div class="mb-3">
            Nóng:
            <input type="text" name="is_hot" class="form-control">
        </div>
        <div class="mb-3">
            Trạng thái:
            <input type="text" name="status" class="form-control">
        </div>
        <div class="mb-3">
            Lượt xem:
            <input type="text" name="view" class="form-control">
        </div>
        <button class="btn btn-warning">Thêm</button>
    </form>
</div>
@endsection
