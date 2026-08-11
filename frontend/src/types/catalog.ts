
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
