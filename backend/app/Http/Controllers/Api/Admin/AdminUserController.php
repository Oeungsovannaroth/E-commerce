<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;

class AdminUserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::with('roles')->paginate(15);
        return response()->json($users);
    }

    public function show($id)
    {
        $user = User::with(['roles.permissions', 'profile', 'addresses'])->findOrFail($id);
        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $validated = $request->validate([
            'status' => 'sometimes|string|in:active,inactive,suspended',
            'roles' => 'sometimes|array',
            'roles.*' => 'exists:roles,_id'
        ]);

        if (isset($validated['status'])) {
            $user->update(['status' => $validated['status']]);
        }

        if (isset($validated['roles'])) {
            // Note: MongoDB many-to-many might need sync equivalent
            // Moloquent handles this differently depending on the implementation.
            // Using custom sync for basic array attachment
            $user->roles()->sync($validated['roles']);
        }

        return response()->json([
            'message' => 'User updated successfully',
            'user' => $user->load('roles')
        ]);
    }
}
