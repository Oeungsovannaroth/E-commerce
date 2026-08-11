const fs = require('fs');
const path = require('path');

const controllersDir = path.join(__dirname, 'app', 'Http', 'Controllers', 'Api', 'Admin');

const controllers = [
  'AdminSubcategoryController',
  'AdminBrandController',
  'AdminAttributeController',
  'AdminTagController',
  'AdminCollectionController',
  'AdminBundleController'
];

const template = (name) => "<?php\n\nnamespace App\\Http\\Controllers\\Api\\Admin;\n\nuse App\\Http\\Controllers\\Controller;\nuse Illuminate\\Http\\Request;\n\nclass " + name + " extends Controller\n{\n    public function index()\n    {\n        return response()->json(['data' => []]);\n    }\n\n    public function store(Request $request)\n    {\n        return response()->json(['message' => 'Created successfully'], 201);\n    }\n\n    public function show($id)\n    {\n        return response()->json(['data' => ['id' => $id, 'name' => 'Placeholder']]);\n    }\n\n    public function update(Request $request, $id)\n    {\n        return response()->json(['message' => 'Updated successfully']);\n    }\n\n    public function destroy($id)\n    {\n        return response()->json(['message' => 'Deactivated successfully']);\n    }\n}\n";

if (!fs.existsSync(controllersDir)) {
  fs.mkdirSync(controllersDir, { recursive: true });
}

controllers.forEach(name => {
  const file = path.join(controllersDir, name + '.php');
  fs.writeFileSync(file, template(name));
  console.log('Created Admin Controller:', name);
});

// Create Public controllers too
const publicControllersDir = path.join(__dirname, 'app', 'Http', 'Controllers', 'Api');
const publicControllers = [
  'PublicCategoryController',
  'PublicBrandController',
  'PublicSearchController'
];

const publicTemplate = (name) => "<?php\n\nnamespace App\\Http\\Controllers\\Api;\n\nuse App\\Http\\Controllers\\Controller;\nuse Illuminate\\Http\\Request;\n\nclass " + name + " extends Controller\n{\n    public function index()\n    {\n        return response()->json(['data' => []]);\n    }\n\n    public function show($id)\n    {\n        return response()->json(['data' => ['id' => $id]]);\n    }\n}\n";

publicControllers.forEach(name => {
  const file = path.join(publicControllersDir, name + '.php');
  if(!fs.existsSync(file)) {
      fs.writeFileSync(file, publicTemplate(name));
      console.log('Created Public Controller:', name);
  }
});
