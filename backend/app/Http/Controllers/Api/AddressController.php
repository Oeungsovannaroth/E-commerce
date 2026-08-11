<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Address;

class AddressController extends Controller
{
    public function index(Request $request)
    {
        $addresses = Address::where('user_id', $request->user()->_id)->get();
        return response()->json($addresses);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'address_line_1' => 'required|string|max:255',
            'address_line_2' => 'nullable|string|max:255',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
            'postal_code' => 'required|string|max:20',
            'country' => 'required|string|max:100',
            'is_default' => 'boolean',
        ]);

        $user = $request->user();
        
        if ($request->is_default) {
            Address::where('user_id', $user->_id)->update(['is_default' => false]);
        }

        $validated['user_id'] = $user->_id;
        $address = Address::create($validated);

        return response()->json([
            'message' => 'Address created successfully',
            'address' => $address
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $address = Address::where('_id', $id)->where('user_id', $request->user()->_id)->firstOrFail();
        return response()->json($address);
    }

    public function update(Request $request, $id)
    {
        $address = Address::where('_id', $id)->where('user_id', $request->user()->_id)->firstOrFail();

        $validated = $request->validate([
            'address_line_1' => 'sometimes|string|max:255',
            'address_line_2' => 'nullable|string|max:255',
            'city' => 'sometimes|string|max:100',
            'state' => 'sometimes|string|max:100',
            'postal_code' => 'sometimes|string|max:20',
            'country' => 'sometimes|string|max:100',
            'is_default' => 'boolean',
        ]);

        if (isset($validated['is_default']) && $validated['is_default']) {
            Address::where('user_id', $request->user()->_id)->update(['is_default' => false]);
        }

        $address->update($validated);

        return response()->json([
            'message' => 'Address updated successfully',
            'address' => $address
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $address = Address::where('_id', $id)->where('user_id', $request->user()->_id)->firstOrFail();
        $address->delete();

        return response()->json([
            'message' => 'Address deleted successfully'
        ]);
    }
}
