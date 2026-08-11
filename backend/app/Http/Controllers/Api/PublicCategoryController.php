<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;

class PublicCategoryController extends Controller
{
    public function index()
    {
        $items = Category::where('status', 'active')->get();
        return response()->json(['data' => $items]);
    }

    public function show($slug)
    {
        $item = Category::where('slug', $slug)->where('status', 'active')->firstOrFail();
        return response()->json(['data' => $item]);
    }
}
