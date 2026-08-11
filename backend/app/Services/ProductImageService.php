<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductImageService
{
    protected $disk = 'public';

    /**
     * Upload an image to the local storage disk safely.
     *
     * @param UploadedFile $file
     * @param string $path
     * @return string URL to access the image
     */
    public function uploadImage(UploadedFile $file, $path = 'products')
    {
        $this->validateImage($file);

        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $storedPath = $file->storeAs($path, $filename, $this->disk);

        return Storage::disk($this->disk)->url($storedPath);
    }

    /**
     * Delete an image from storage.
     *
     * @param string $url
     * @return bool
     */
    public function deleteImage($url)
    {
        if (!$url) return false;
        
        $path = str_replace('/storage/', '', parse_url($url, PHP_URL_PATH));
        
        if (Storage::disk($this->disk)->exists($path)) {
            return Storage::disk($this->disk)->delete($path);
        }

        return false;
    }

    /**
     * Validate the uploaded image explicitly.
     *
     * @param UploadedFile $file
     */
    protected function validateImage(UploadedFile $file)
    {
        $allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        
        if (!in_array($file->getMimeType(), $allowedMimes)) {
            throw new \InvalidArgumentException('Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed.');
        }

        if ($file->getSize() > 2048 * 1024) { // 2MB
            throw new \InvalidArgumentException('Image size must not exceed 2MB.');
        }
    }
}
