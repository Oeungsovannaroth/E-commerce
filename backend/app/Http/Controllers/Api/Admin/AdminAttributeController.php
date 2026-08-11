<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductAttribute;
use Illuminate\Support\Str;

class AdminAttributeController extends Controller
{
    public function index(Request $request)
    {
        $query = ProductAttribute::query();
        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }
        return response()->json($query->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->all();
        if (empty($data['slug']) && !empty($data['name'])) {
            $data['slug'] = Str::slug($data['name']);
        }
        $item = ProductAttribute::create($data);
        return response()->json($item, 201);
    }

    public function show($id)
    {
        $item = ProductAttribute::findOrFail($id);
        return response()->json($item);
    }

    public function update(Request $request, $id)
    {
        $item = ProductAttribute::findOrFail($id);
        $data = $request->all();
        if (isset($data['name']) && empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }
        $item->update($data);
        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = ProductAttribute::findOrFail($id);
        $item->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
