@section('content')
    <div class="container">
        <h1>Inventory Item Details</h1>
        <p><strong>ID:</strong> {{ $inventory->id }}</p>
        <p><strong>Product ID:</strong> {{ $inventory->product_id }}</p>
        <p><strong>Variant ID:</strong> {{ $inventory->variant_id }}</p>
        <p><strong>Quantity:</strong> {{ $inventory->quantity }}</p>
        <a href="{{ route('inventories.index') }}" class="btn btn-secondary">Back to List</a>
    </div>

