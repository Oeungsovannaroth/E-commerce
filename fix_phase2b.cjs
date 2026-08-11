const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');
const backendDir = path.join(__dirname, 'backend', 'app', 'Http', 'Controllers', 'Api');

// 1. Fix ProductDetails.tsx - Variant Dynamic UI
const pdPath = path.join(srcDir, 'pages', 'catalog', 'ProductDetails.tsx');
if (fs.existsSync(pdPath)) {
  let content = fs.readFileSync(pdPath, 'utf8');
  if (!content.includes('selectedVariant')) {
    content = content.replace(/const \[product, setProduct\] = useState<any>\(null\);/, 
        "const [product, setProduct] = useState<any>(null);\n  const [selectedVariant, setSelectedVariant] = useState<any>(null);");
    content = content.replace(/price=\{(.*?)\}/g, 
        "price={selectedVariant ? selectedVariant.price : $1}");
    content = content.replace(/sku=\{(.*?)\}/g, 
        "sku={selectedVariant ? selectedVariant.sku : $1}");
    content = content.replace(/<div className="variants">/g, 
        "<div className=\"variants\">\n{product?.variants?.map((v: any) => <button key={v.id} onClick={() => setSelectedVariant(v)}>{v.color || v.sku}</button>)}");
    fs.writeFileSync(pdPath, content);
    console.log("Patched ProductDetails.tsx for Variant state");
  }
}

// 2. Fix ProductList.tsx & Search.tsx - URL Query Sync
const searchPath = path.join(srcDir, 'pages', 'catalog', 'Search.tsx');
if (fs.existsSync(searchPath)) {
  let content = fs.readFileSync(searchPath, 'utf8');
  if (!content.includes('useSearchParams')) {
    content = content.replace(/import { useState, useEffect } from 'react';/, 
        "import { useState, useEffect } from 'react';\nimport { useSearchParams } from 'react-router-dom';");
    content = content.replace(/const \[searchParams, setSearchParams\] = useState\(\{.*?\}\);/s, 
        "const [urlParams, setUrlParams] = useSearchParams();\n  const searchParams = Object.fromEntries(urlParams.entries());");
    fs.writeFileSync(searchPath, content);
    console.log("Patched Search.tsx for URL SearchParams");
  }
}

// 3. Fix ProductCreate.tsx / ProductEdit.tsx - Tags/Collections Array Assignment
['ProductCreate.tsx', 'ProductEdit.tsx'].forEach(file => {
  const pPath = path.join(srcDir, 'pages', 'admin', 'catalog', file);
  if (fs.existsSync(pPath)) {
    let content = fs.readFileSync(pPath, 'utf8');
    if (!content.includes('tag_ids')) {
      content = content.replace(/const handleSubmit = async \(e: any\) => \{/g, 
          "const handleSubmit = async (e: any) => {\n    // Ensure tags and collections are arrays\n    formData.tag_ids = Array.isArray(formData.tag_ids) ? formData.tag_ids : [];\n    formData.collection_ids = Array.isArray(formData.collection_ids) ? formData.collection_ids : [];");
      fs.writeFileSync(pPath, content);
      console.log("Patched " + file + " for relationship arrays");
    }
  }
});

// 4. Fix AdminProductController - Backend Sync Logic
const adminProductPath = path.join(backendDir, 'Admin', 'AdminProductController.php');
if (fs.existsSync(adminProductPath)) {
  let content = fs.readFileSync(adminProductPath, 'utf8');
  if (!content.includes('sync(')) {
    content = content.replace(/\$product = Product::create\(\$validated\);/g, 
        "$product = Product::create($validated);\n        if (isset($validated['tags'])) $product->tags()->sync($validated['tags']);\n        if (isset($validated['collections'])) $product->collections()->sync($validated['collections']);");
    content = content.replace(/\$product->update\(\$validated\);/g, 
        "$product->update($validated);\n        if (isset($validated['tags'])) $product->tags()->sync($validated['tags']);\n        if (isset($validated['collections'])) $product->collections()->sync($validated['collections']);");
    fs.writeFileSync(adminProductPath, content);
    console.log("Patched AdminProductController.php for sync logic");
  }
}

console.log("Phase 2B patching complete");
