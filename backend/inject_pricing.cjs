const fs = require('fs');
const path = require('path');

const productControllerPath = path.join(__dirname, 'app', 'Http', 'Controllers', 'Api', 'Admin', 'AdminProductController.php');

if (fs.existsSync(productControllerPath)) {
  let content = fs.readFileSync(productControllerPath, 'utf8');

  // Inject selling price logic into store method
  content = content.replace(
    /\$product = Product::create\(\$validated\);/g,
    `$validated['selling_price'] = $this->calculateSellingPrice($validated['price'], $validated['discount_type'] ?? null, $validated['discount_value'] ?? 0);
        $product = Product::create($validated);`
  );

  // Inject selling price logic into update method
  content = content.replace(
    /\$product->update\(\$validated\);/g,
    `if (isset($validated['price'])) {
            $validated['selling_price'] = $this->calculateSellingPrice($validated['price'], $validated['discount_type'] ?? $product->discount_type, $validated['discount_value'] ?? $product->discount_value);
        }
        $product->update($validated);`
  );

  // Add the calculation helper method
  if (!content.includes('calculateSellingPrice')) {
    content = content.replace(
      /}\s*$/g,
      `
    private function calculateSellingPrice($price, $discountType, $discountValue)
    {
        $price = (float) $price;
        $discountValue = (float) $discountValue;
        
        if (!$discountType || $discountValue <= 0) {
            return $price;
        }

        if ($discountType === 'percentage') {
            return max(0, $price - ($price * ($discountValue / 100)));
        }

        if ($discountType === 'fixed') {
            return max(0, $price - $discountValue);
        }

        return $price;
    }
}
`
    );
  }

  fs.writeFileSync(productControllerPath, content);
  console.log('Injected pricing logic into AdminProductController');
}
