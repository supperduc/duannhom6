@section('content')
    <div class="container">
        <h1>Thêm Kho Hàng Mới</h1>

        @if ($errors->any())
            <div class="alert alert-danger">
                <ul>
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form action="{{ route('inventory.store') }}" method="POST">
            @csrf
            <div class="mb-3">
                <label for="product_id" class="form-label">Product ID</label>
                <input type="number" name="product_id" class="form-control" required>
            </div>
            <div class="mb-3">
                <label for="variant_id" class="form-label">Variant ID</label>
                <input type="number" name="variant_id" class="form-control">
            </div>
            <div class="mb-3">
                <label for="quantity" class="form-label">Số Lượng</label>
                <input type="number" name="quantity" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-primary">Thêm</button>
        </form>
    </div>