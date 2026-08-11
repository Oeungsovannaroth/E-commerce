<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductBundle;
use Illuminate\Support\Str;

class AdminBundleController extends Controller
{
    public function index(Request $request)
    {
        $query = ProductBundle::query();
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
        $item = ProductBundle::create($data);
        return response()->json($item, 201);
    }

    public function show($id)
    {
        $item = ProductBundle::findOrFail($id);
        return response()->json($item);
    }

    public function update(Request $request, $id)
    {
        $item = ProductBundle::findOrFail($id);
        $data = $request->all();
        if (isset($data['name']) && empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }
        $item->update($data);
        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = ProductBundle::findOrFail($id);
        $item->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
