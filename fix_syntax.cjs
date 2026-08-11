const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');
const typesDir = path.join(srcDir, 'types');

if (!fs.existsSync(typesDir)) {
    fs.mkdirSync(typesDir, { recursive: true });
}

// Create basic types
fs.writeFileSync(path.join(typesDir, 'api.ts'), `
export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination?: {
        current_page: number;
        last_page: number;
        total: number;
    };
}
`);

fs.writeFileSync(path.join(typesDir, 'catalog.ts'), `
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
    price: number;
    selling_price: number;
    status: string;
    variants?: any[];
}
`);

// Fix the syntax errors caused by the previous script
function fixSyntax(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            fixSyntax(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('} , FormEvent } from \'react\'')) {
                content = content.replace(/} , FormEvent } from 'react';/g, ', FormEvent } from \'react\';');
                fs.writeFileSync(fullPath, content);
            }
        }
    }
}

fixSyntax(srcDir);
console.log('Fixed import syntax and created base types');
