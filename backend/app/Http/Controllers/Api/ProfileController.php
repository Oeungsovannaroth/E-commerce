<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\CustomerProfile;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $user = $request->user();
        $profile = CustomerProfile::where('user_id', $user->_id)->first();

        return response()->json([
            'user' => $user,
            'profile' => $profile
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();
        
        $validatedUser = $request->validate([
            'first_name' => 'sometimes|string|max:255',
            'last_name' => 'sometimes|string|max:255',
            'phone_number' => 'sometimes|string|max:20|unique:users,phone_number,' . $user->_id . ',_id',
        ]);
        
        $validatedProfile = $request->validate([
            'date_of_birth' => 'sometimes|date',
            'gender' => 'sometimes|in:male,female,other',
        ]);

        $user->update($validatedUser);

        $profile = CustomerProfile::updateOrCreate(
            ['user_id' => $user->_id],
            $validatedProfile
        );

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user->fresh(),
            'profile' => $profile
        ]);
    }

    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        $user = $request->user();
        $profile = CustomerProfile::firstOrCreate(['user_id' => $user->_id]);

        if ($request->hasFile('avatar')) {
            // Delete old avatar if exists
            if ($profile->avatar_url) {
                // Remove /storage/ prefix to get relative path
                $oldPath = str_replace('/storage/', 'public/', $profile->avatar_url);
                Storage::delete($oldPath);
            }

            $path = $request->file('avatar')->store('public/avatars');
            $url = Storage::url($path);

            $profile->update(['avatar_url' => $url]);
        }

        return response()->json([
            'message' => 'Avatar updated successfully',
            'avatar_url' => $profile->avatar_url
        ]);
    }
}
