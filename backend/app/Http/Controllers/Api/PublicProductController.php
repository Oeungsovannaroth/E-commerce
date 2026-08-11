<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;

class PublicProductController extends Controller
{
    public function index(Request $request)
    {
        // Only active products
        $query = Product::with(['category', 'brand', 'images'])->where('status', 'active');
        
        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('sku', 'like', '%' . $request->search . '%');
        }

        if ($request->has('category')) {
            // Find category by slug and filter
            $category = \App\Models\Category::where('slug', $request->category)->first();
            if ($category) {
                $query->where('category_id', $category->_id);
            }
        }

        if ($request->has('brand')) {
            $brand = \App\Models\Brand::where('slug', $request->brand)->first();
            if ($brand) {
                $query->where('brand_id', $brand->_id);
            }
        }

        if ($request->has('min_price')) {
            $query->where('selling_price', '>=', (float)$request->min_price);
        }

        if ($request->has('max_price')) {
            $query->where('selling_price', '<=', (float)$request->max_price);
        }

        // Sorting
        $sort = $request->get('sort', 'newest');
        switch ($sort) {
            case 'price_asc':
                $query->orderBy('selling_price', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('selling_price', 'desc');
                break;
            case 'popular':
                $query->orderBy('is_bestseller', 'desc');
                break;
            case 'newest':
            default:
                $query->orderBy('created_at', 'desc');
                break;
        }

        $products = $query->paginate($request->get('per_page', 20));
        
        return ProductResource::collection($products);
    }

    public function show($slug)
    {
        $product = Product::with(['category', 'brand', 'images', 'variants', 'tags'])
                          ->where('slug', $slug)
                          ->where('status', 'active')
                          ->firstOrFail();

        return new ProductResource($product);
    }
}
