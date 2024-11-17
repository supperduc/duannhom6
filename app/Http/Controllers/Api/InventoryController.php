<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index()
{
    $inventories = Inventory::all();
    return view('inventories.index', compact('inventories'));
}

public function create()
{
    return view('inventories.create');
}

public function store(Request $request)
{
    $validated = $request->validate([
        'product_id' => 'required|integer',
        'variant_id' => 'nullable|integer',
        'quantity' => 'required|integer',
    ]);

    Inventory::create($validated);

    return redirect()->route('inventories.index');
}

public function show($id)
{
    $inventory = Inventory::findOrFail($id);
    return view('inventories.show', compact('inventory'));
}


public function edit($id)
{
    $inventory = Inventory::findOrFail($id);
    return view('inventories.edit', compact('inventory'));
}

public function update(Request $request, $id)
{
    $inventory = Inventory::findOrFail($id);

    $validated = $request->validate([
        'product_id' => 'required|integer',
        'variant_id' => 'nullable|integer',
        'quantity' => 'required|integer',
    ]);

    $inventory->update($validated);

    return redirect()->route('inventories.index');
}

public function destroy($id)
{
    $inventory = Inventory::findOrFail($id);
    $inventory->delete();

    return redirect()->route('inventories.index');
}
}
