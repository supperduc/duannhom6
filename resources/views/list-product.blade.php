@extends('layouts.default')
@section('title')
    @parent
    Danh sách
@endsection
@section('content')
<div class="p-4" style="min-height: 800px;">
    <a href="{{ route('products.addProduct') }}" class="btn btn-primary">Thêm mới</a>
    <table class="table">
        <thead>
            <tr>
                <th>STT</th>
                <th>Tên sản phẩm</th>
                <th>Mã sản phẩm</th>
                <th>Hình ảnh</th>
                <th>Giá</th>
                <th>Nóng</th>
                <th>Trạng thái</th>
                <th>Lượt xem</th>
                <th>Hành động</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($listProduct as $key => $value)
            <tr>
                <td>{{ $key + 1 }}</td>
                <td>{{ $value->name }}</td>
                <td>{{ $value->product_code }}</td>
                <td>
                    <img src="{{ Storage::url($value->image) }}" alt="" width="100">
                </td>
                <td>{{ $value->price }}</td>
                <td>{{ $value->is_hot }}</td>
                <td>{{ $value->status }}</td>
                <td>{{ $value->view }}</td>
                <td>
                    <a href="{{ route('products.updateProduct', $value->id) }}" class="btn btn-warning">Sửa</a>
                    <form action="{{ route('products.delete', $value->id) }}" method="POST" style="display:inline;">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-danger">Xóa</button>
                    </form>
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection
