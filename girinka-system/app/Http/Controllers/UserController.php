<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with('role:id,name')
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'phone', 'role_id']);

        return response()->json($users);
    }

    public function resetPassword(Request $request, string $id)
    {
        $validated = $request->validate([
            'password' => ['required', 'string', Password::min(8)->mixedCase()->numbers()->symbols()],
        ]);

        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $user->update(['password' => $validated['password']]);

        // Sign the user out everywhere so the old password stops working immediately
        $user->tokens()->delete();

        return response()->json(['message' => 'Password reset successfully']);
    }
}