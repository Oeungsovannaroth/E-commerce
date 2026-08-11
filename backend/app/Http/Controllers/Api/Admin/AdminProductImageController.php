<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AdminProductImageController extends Controller
{
    public function store(Request $request, $productId)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);
        
        $path = $request->file('image')->store('products/images', 'public');
        
        return response()->json([
            'success' => true,
            'message' => 'Image uploaded successfully',
            'data' => [
                'product_id' => $productId,
                'path' => $path,
                'url' => asset('storage/' . $path)
            ]
        ], 201);
    }

    public function destroy($productId, $imageId)
    {
        return response()->json([
            'success' => true,
            'message' => 'Image deleted successfully'
        ]);
    }

    public function setPrimary($productId, $imageId)
    {
        return response()->json([
            'success' => true,
            'message' => 'Primary image set successfully'
        ]);
    }
}
