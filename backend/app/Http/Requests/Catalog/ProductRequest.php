<?php

namespace App\Http\Requests\Catalog;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('product') ? $this->route('product')->_id : null;

        return [
            'name' => 'required|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:products,slug,' . $id . ',_id',
            'sku' => 'required|string|unique:products,sku,' . $id . ',_id',
            'category_id' => 'required|exists:categories,_id',
            'subcategory_id' => 'nullable|exists:subcategories,_id',
            'brand_id' => 'nullable|exists:brands,_id',
            'description' => 'nullable|string',
            'short_description' => 'nullable|string|max:500',
            'cost_price' => 'required|numeric|min:0',
            'price' => 'required|numeric|min:0',
            'discount_type' => 'required|in:percentage,fixed,none',
            'discount_value' => 'required|numeric|min:0',
            'weight' => 'nullable|numeric|min:0',
            'status' => 'required|in:draft,active,inactive,out_of_stock',
            'is_featured' => 'boolean',
            'is_new' => 'boolean',
            'is_bestseller' => 'boolean',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string'
        ];
    }
}
