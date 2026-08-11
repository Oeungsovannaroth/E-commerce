<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Brand;

class PublicBrandController extends Controller
{
    public function index()
    {
        $items = Brand::where('status', 'active')->get();
        return response()->json(['data' => $items]);
    }

    public function show($slug)
    {
        $item = Brand::where('slug', $slug)->where('status', 'active')->firstOrFail();
        return response()->json(['data' => $item]);
    }
}
