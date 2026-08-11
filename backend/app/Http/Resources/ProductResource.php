<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'sku' => $this->sku,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'price' => $this->price,
            'discount_type' => $this->discount_type,
            'discount_value' => $this->discount_value,
            'selling_price' => $this->selling_price,
            'weight' => $this->weight,
            'status' => $this->status,
            'is_featured' => $this->is_featured,
            'is_new' => $this->is_new,
            'is_bestseller' => $this->is_bestseller,
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            // Include relationships if loaded
            'category' => $this->whenLoaded('category'),
            'subcategory' => $this->whenLoaded('subcategory'),
            'brand' => $this->whenLoaded('brand'),
            'images' => $this->whenLoaded('images'),
            'variants' => $this->whenLoaded('variants'),
            'tags' => $this->whenLoaded('tags'),
        ];
    }
}
