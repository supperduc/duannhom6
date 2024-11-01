{{-- resources/views/variants/create.blade.php --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thêm biến thể mới</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
</head>
<body>
    <div class="container mt-5">
        <h1>Thêm biến thể mới</h1>
        @if ($errors->any())
    <div class="alert alert-danger">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif


        <form action="{{ route('variants.store') }}" method="POST" enctype="multipart/form-data">
            @csrf
            <div class="form-group">
                <label for="image">Hình ảnh</label>
                <input type="file" name="image" class="form-control" accept="image/*">
            </div>

            <div class="form-group">
                <label for="sale_price">Giá bán</label>
                <input type="number" name="sale_price" class="form-control" required>
            </div>

            <div class="form-group">
                <label for="quantity">Số lượng</label>
                <input type="number" name="quantity" class="form-control" required>
            </div>

            <div class="form-group">
                <label for="stock">Tồn kho</label>
                <input type="number" name="stock" class="form-control" required>
            </div>

            <div class="form-group">
                <label for="color">Màu sắc</label>
                <input type="text" name="color" class="form-control" required>
            </div>

            <div class="form-group">
                <label for="sizes">Kích cỡ</label>
                <input type="text" name="sizes" class="form-control" required>
            </div>

            <div class="form-group">
                <label for="product_id">ID Sản phẩm</label>
                <input type="number" name="product_id" class="form-control" required>
            </div>

            <button type="submit" class="btn btn-primary">Thêm</button>
        </form>
    </div>
</body>
</html>
