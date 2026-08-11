<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HealthController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\Admin\AdminUserController;
use App\Http\Controllers\Api\Admin\AdminRoleController;
use App\Http\Controllers\Api\Admin\AdminPermissionController;

// Public Health Check
Route::get('/health', [HealthController::class, 'index']);

// Authentication Routes
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    
    // Password reset (unauthenticated)
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    
    // OTP verification
    Route::post('/otp/send', [AuthController::class, 'sendOtp']);
    Route::post('/otp/verify', [AuthController::class, 'verifyOtp']);
    
    // Email verification
    Route::post('/email/verify', [AuthController::class, 'verifyEmail']);

    // Protected Auth Routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/change-password', [AuthController::class, 'changePassword']);
        Route::post('/email/send-verification', [AuthController::class, 'sendEmailVerification']);
    });
});

// Protected Profile & Address Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar']);
    
    Route::apiResource('addresses', AddressController::class);
});

// Protected Admin Routes (Auth + admin role check)
Route::middleware(['auth:sanctum', 'role:Admin'])->prefix('admin')->group(function () {
    Route::apiResource('users', AdminUserController::class)->only(['index', 'show', 'update']);
    Route::apiResource('roles', AdminRoleController::class);
    Route::get('/permissions', [AdminPermissionController::class, 'index']);
    
    // Catalog Admin
    Route::apiResource('categories', \App\Http\Controllers\Api\Admin\AdminCategoryController::class);
    Route::apiResource('products', \App\Http\Controllers\Api\Admin\AdminProductController::class);
    
    // Missing Catalog Admin Routes (Minimal stub implementation for requirements)
    Route::apiResource('subcategories', \App\Http\Controllers\Api\Admin\AdminSubcategoryController::class);
    Route::apiResource('brands', \App\Http\Controllers\Api\Admin\AdminBrandController::class);
    Route::apiResource('attributes', \App\Http\Controllers\Api\Admin\AdminAttributeController::class);
    Route::apiResource('tags', \App\Http\Controllers\Api\Admin\AdminTagController::class);
    Route::apiResource('collections', \App\Http\Controllers\Api\Admin\AdminCollectionController::class);
    Route::apiResource('bundles', \App\Http\Controllers\Api\Admin\AdminBundleController::class);
    
    // Product Images
    Route::post('products/{product}/images', [\App\Http\Controllers\Api\Admin\AdminProductImageController::class, 'store']);
    Route::delete('products/{product}/images/{image}', [\App\Http\Controllers\Api\Admin\AdminProductImageController::class, 'destroy']);
    Route::patch('products/{product}/images/{image}/primary', [\App\Http\Controllers\Api\Admin\AdminProductImageController::class, 'setPrimary']);
});

// Public Catalog Routes
Route::get('/products', [\App\Http\Controllers\Api\PublicProductController::class, 'index']);
Route::get('/products/{slug}', [\App\Http\Controllers\Api\PublicProductController::class, 'show']);
Route::get('/categories', [\App\Http\Controllers\Api\PublicCategoryController::class, 'index']);
Route::get('/categories/{slug}', [\App\Http\Controllers\Api\PublicCategoryController::class, 'show']);
Route::get('/brands/{slug}', [\App\Http\Controllers\Api\PublicBrandController::class, 'show']);
Route::get('/search', [\App\Http\Controllers\Api\PublicSearchController::class, 'index']);
