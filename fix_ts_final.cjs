const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');

// 1. Update Product Interface
const catalogTsPath = path.join(srcDir, 'types', 'catalog.ts');
if (fs.existsSync(catalogTsPath)) {
    fs.writeFileSync(catalogTsPath, `
export interface Category {
    id: string;
    name: string;
    slug: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    sku?: string;
    description?: string;
    short_description?: string;
    price: number;
    discount_type?: string;
    discount_value?: number;
    selling_price: number;
    status: string;
    category?: any;
    variants?: any[];
}
`);
    console.log('Updated Product Interface');
}

// 2. Fix FormEvent imports for verbatimModuleSyntax
function fixFormEvent(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            fixFormEvent(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('import { FormEvent } from \'react\';')) {
                content = content.replace(/import \{ FormEvent \} from 'react';/g, 'import type { FormEvent } from \'react\';');
                fs.writeFileSync(fullPath, content);
            }
            if (content.includes(', FormEvent } from \'react\';')) {
                content = content.replace(/, FormEvent \} from 'react';/g, '} from \'react\';\nimport type { FormEvent } from \'react\';');
                fs.writeFileSync(fullPath, content);
            }
        }
    }
}
fixFormEvent(srcDir);
console.log('Fixed FormEvent imports');

// 3. Remove unused variables in ProductList.tsx and AuthContext.tsx
const authContextPath = path.join(srcDir, 'contexts', 'AuthContext.tsx');
if (fs.existsSync(authContextPath)) {
    let content = fs.readFileSync(authContextPath, 'utf8');
    content = content.replace(/, AuthResponse/g, '');
    fs.writeFileSync(authContextPath, content);
}

const productListPath = path.join(srcDir, 'pages', 'catalog', 'ProductList.tsx');
if (fs.existsSync(productListPath)) {
    let content = fs.readFileSync(productListPath, 'utf8');
    content = content.replace(/const \[categories, setCategories\] = useState<any\[\]>\(\[\]\);\n?/g, '');
    content = content.replace(/fetchCategories\(\);\n?/g, '');
    content = content.replace(/const fetchCategories = async \(\) => \{[\s\S]*?\};\n?/g, '');
    fs.writeFileSync(productListPath, content);
}
console.log('Removed unused vars');

