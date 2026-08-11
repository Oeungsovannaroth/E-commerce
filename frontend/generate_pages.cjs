const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const pages = {
  'auth/VerifyEmail.tsx': `import React from 'react';\n\nconst VerifyEmail = () => <div className="p-8">Verify Email Page</div>;\n\nexport default VerifyEmail;`,
  'auth/VerifyOtp.tsx': `import React from 'react';\n\nconst VerifyOtp = () => <div className="p-8">Verify OTP Page</div>;\n\nexport default VerifyOtp;`,
  'auth/ForgotPassword.tsx': `import React from 'react';\n\nconst ForgotPassword = () => <div className="p-8">Forgot Password Page</div>;\n\nexport default ForgotPassword;`,
  'auth/ResetPassword.tsx': `import React from 'react';\n\nconst ResetPassword = () => <div className="p-8">Reset Password Page</div>;\n\nexport default ResetPassword;`,
  'profile/Profile.tsx': `import React from 'react';\n\nconst Profile = () => <div className="p-8">Profile Page</div>;\n\nexport default Profile;`,
  'profile/Addresses.tsx': `import React from 'react';\n\nconst Addresses = () => <div className="p-8">Addresses Page</div>;\n\nexport default Addresses;`,
  'admin/users/Users.tsx': `import React from 'react';\n\nconst Users = () => <div className="p-8">Admin Users Page</div>;\n\nexport default Users;`,
  'admin/users/UserDetails.tsx': `import React from 'react';\n\nconst UserDetails = () => <div className="p-8">Admin User Details Page</div>;\n\nexport default UserDetails;`,
  'admin/users/Roles.tsx': `import React from 'react';\n\nconst Roles = () => <div className="p-8">Admin Roles Page</div>;\n\nexport default Roles;`,
  'admin/users/Permissions.tsx': `import React from 'react';\n\nconst Permissions = () => <div className="p-8">Admin Permissions Page</div>;\n\nexport default Permissions;`,
  'catalog/Search.tsx': `import React from 'react';\n\nconst Search = () => <div className="p-8">Search Page</div>;\n\nexport default Search;`,
  'catalog/CategoryProducts.tsx': `import React from 'react';\n\nconst CategoryProducts = () => <div className="p-8">Category Products Page</div>;\n\nexport default CategoryProducts;`,
  'catalog/BrandProducts.tsx': `import React from 'react';\n\nconst BrandProducts = () => <div className="p-8">Brand Products Page</div>;\n\nexport default BrandProducts;`,
  'admin/catalog/Categories.tsx': `import React from 'react';\n\nconst Categories = () => <div className="p-8">Admin Categories Page</div>;\n\nexport default Categories;`,
  'admin/catalog/Subcategories.tsx': `import React from 'react';\n\nconst Subcategories = () => <div className="p-8">Admin Subcategories Page</div>;\n\nexport default Subcategories;`,
  'admin/catalog/Brands.tsx': `import React from 'react';\n\nconst Brands = () => <div className="p-8">Admin Brands Page</div>;\n\nexport default Brands;`,
  'admin/catalog/Products.tsx': `import React from 'react';\n\nconst Products = () => <div className="p-8">Admin Products Page</div>;\n\nexport default Products;`,
  'admin/catalog/ProductCreate.tsx': `import React from 'react';\n\nconst ProductCreate = () => <div className="p-8">Admin Product Create Page</div>;\n\nexport default ProductCreate;`,
  'admin/catalog/ProductEdit.tsx': `import React from 'react';\n\nconst ProductEdit = () => <div className="p-8">Admin Product Edit Page</div>;\n\nexport default ProductEdit;`,
  'admin/catalog/Attributes.tsx': `import React from 'react';\n\nconst Attributes = () => <div className="p-8">Admin Attributes Page</div>;\n\nexport default Attributes;`,
  'admin/catalog/Tags.tsx': `import React from 'react';\n\nconst Tags = () => <div className="p-8">Admin Tags Page</div>;\n\nexport default Tags;`,
  'admin/catalog/Collections.tsx': `import React from 'react';\n\nconst Collections = () => <div className="p-8">Admin Collections Page</div>;\n\nexport default Collections;`,
  'admin/catalog/Bundles.tsx': `import React from 'react';\n\nconst Bundles = () => <div className="p-8">Admin Bundles Page</div>;\n\nexport default Bundles;`
};

Object.entries(pages).forEach(([relPath, content]) => {
  const fullPath = path.join(pagesDir, relPath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fullPath, content);
  console.log('Created:', relPath);
});
