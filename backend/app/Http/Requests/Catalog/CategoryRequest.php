<?php

namespace App\Http\Requests\Catalog;

use Illuminate\Foundation\Http\FormRequest;

class CategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('category') ? $this->route('category')->_id : null;
        
        return [
            'name' => 'required|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:categories,slug,' . $id . ',_id',
            'description' => 'nullable|string',
            'image' => 'nullable|url',
            'status' => 'required|in:active,inactive',
            'sort_order' => 'integer|min:0'
        ];
    }
}
