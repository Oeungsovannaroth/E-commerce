<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;

class PublicSearchController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::where('status', 'active');
        
        if ($request->has('q')) {
            $query->where('name', 'like', '%' . $request->q . '%');
        }
        if ($request->has('category')) {
            $query->where('category_id', $request->category);
        }
        if ($request->has('brand')) {
            $query->where('brand_id', $request->brand);
        }
        if ($request->has('min_price')) {
            $query->where('selling_price', '>=', (float)$request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('selling_price', '<=', (float)$request->max_price);
        }
        
        $products = $query->paginate(20);
        
        // Strip cost_price from public results
        $products->getCollection()->transform(function($product) {
            unset($product->cost_price);
            return $product;
        });

        return response()->json($products);
    }
}
