@section('content')
    <div class="container">
        <h1>Chỉnh sửa Kho Hàng</h1>

        @if ($errors->any())
            <div class="alert alert-danger">
                <ul>
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form action="{{ route('inventories.update', $inventory->id) }}" method="POST">
            @csrf
            @method('PUT')
            <div class="mb-3">
                <label for="product_id" class="form-label">Product ID</label>
                <input type="number" name="product_id" class="form-control" value="{{ $inventory->product_id }}" required>
            </div>
            <div class="mb-3">
                <label for="variant_id" class="form-label">Variant ID</label>
                <input type="number" name="variant_id" class="form-control" value="{{ $inventory->variant_id }}">
            </div>
            <div class="mb-3">
                <label for="quantity" class="form-label">Số Lượng</label>
                <input type="number" name="quantity" class="form-control" value="{{ $inventory->quantity }}" required>
            </div>
            <button type="submit" class="btn btn-primary">Cập Nhật</button>
        </form>
    </div>

