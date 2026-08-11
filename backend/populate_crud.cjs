const fs = require('fs');
const path = require('path');

const controllersDir = path.join(__dirname, 'app', 'Http', 'Controllers', 'Api', 'Admin');

const models = {
  AdminSubcategoryController: 'Subcategory',
  AdminBrandController: 'Brand',
  AdminAttributeController: 'ProductAttribute',
  AdminTagController: 'Tag',
  AdminCollectionController: 'Collection',
  AdminBundleController: 'ProductBundle'
};

Object.entries(models).forEach(([controllerName, modelName]) => {
  const content = `<?php

namespace App\\Http\\Controllers\\Api\\Admin;

use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;
use App\\Models\\${modelName};
use Illuminate\\Support\\Str;

class ${controllerName} extends Controller
{
    public function index(Request $request)
    {
        $query = ${modelName}::query();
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
        $item = ${modelName}::create($data);
        return response()->json($item, 201);
    }

    public function show($id)
    {
        $item = ${modelName}::findOrFail($id);
        return response()->json($item);
    }

    public function update(Request $request, $id)
    {
        $item = ${modelName}::findOrFail($id);
        $data = $request->all();
        if (isset($data['name']) && empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }
        $item->update($data);
        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = ${modelName}::findOrFail($id);
        $item->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
`;
  const file = path.join(controllersDir, controllerName + '.php');
  fs.writeFileSync(file, content);
  console.log('Populated:', controllerName);
});

const publicControllersDir = path.join(__dirname, 'app', 'Http', 'Controllers', 'Api');

const publicControllers = {
  PublicCategoryController: 'Category',
  PublicBrandController: 'Brand'
};

Object.entries(publicControllers).forEach(([controllerName, modelName]) => {
  const content = `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;
use App\\Models\\${modelName};

class ${controllerName} extends Controller
{
    public function index()
    {
        $items = ${modelName}::where('status', 'active')->get();
        return response()->json(['data' => $items]);
    }

    public function show($slug)
    {
        $item = ${modelName}::where('slug', $slug)->where('status', 'active')->firstOrFail();
        return response()->json(['data' => $item]);
    }
}
`;
  const file = path.join(publicControllersDir, controllerName + '.php');
  fs.writeFileSync(file, content);
  console.log('Populated:', controllerName);
});

const searchController = `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;
use App\\Models\\Product;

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
`;
fs.writeFileSync(path.join(publicControllersDir, 'PublicSearchController.php'), searchController);
console.log('Populated: PublicSearchController');

