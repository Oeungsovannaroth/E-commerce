<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Requests\Catalog\ProductRequest;
use App\Services\ProductPricingService;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class AdminProductController extends Controller
{
    protected $pricingService;

    public function __construct(ProductPricingService $pricingService)
    {
        $this->pricingService = $pricingService;
    }

    public function index(Request $request)
    {
        $query = Product::query();
        
        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('sku', 'like', '%' . $request->search . '%');
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $products = $query->paginate($request->get('per_page', 20));
        return response()->json($products);
    }

    public function store(ProductRequest $request)
    {
        $validated = $request->validated();
        
        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }
        
        // Calculate selling price
        $validated['selling_price'] = $this->pricingService->calculateSellingPrice(
            $validated['price'], 
            $validated['discount_type'], 
            $validated['discount_value']
        );

        $validated['selling_price'] = $this->calculateSellingPrice($validated['price'], $validated['discount_type'] ?? null, $validated['discount_value'] ?? 0);
        $product = Product::create($validated);
        if (isset($validated['tags'])) $product->tags()->sync($validated['tags']);
        if (isset($validated['collections'])) $product->collections()->sync($validated['collections']);
        return response()->json($product, 201);
    }

    public function show($id)
    {
        $product = Product::with(['category', 'brand', 'images', 'variants'])->findOrFail($id);
        return response()->json($product);
    }

    public function update(ProductRequest $request, $id)
    {
        $product = Product::findOrFail($id);
        $validated = $request->validated();
        
        if (isset($validated['name']) && empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        // Recalculate selling price if pricing fields change
        $price = $validated['price'] ?? $product->price;
        $discountType = $validated['discount_type'] ?? $product->discount_type;
        $discountValue = $validated['discount_value'] ?? $product->discount_value;

        $validated['selling_price'] = $this->pricingService->calculateSellingPrice($price, $discountType, $discountValue);

        if (isset($validated['price'])) {
            $validated['selling_price'] = $this->calculateSellingPrice($validated['price'], $validated['discount_type'] ?? $product->discount_type, $validated['discount_value'] ?? $product->discount_value);
        }
        $product->update($validated);
        if (isset($validated['tags'])) $product->tags()->sync($validated['tags']);
        if (isset($validated['collections'])) $product->collections()->sync($validated['collections']);
        return response()->json($product);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        $product->update(['status' => 'inactive']);
        return response()->json(['message' => 'Product deactivated successfully']);
    }
}
