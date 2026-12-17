<?php

namespace App\Http\Controllers;

use App\Models\Village;

class VillageController extends Controller
{
    public function index()
    {
        $villages = Village::with('sector')->orderBy('name')->get();

        return response()->json($villages);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'sector_id' => 'required|exists:sectors,id',
            'name' => 'required|string|max:100',
        ]);

        $village = Village::create($validated);

        return response()->json([
            'message' => 'Village added successfully',
            'village' => $village->load('sector'),
        ], 201);
    }

    public function destroy(string $id)
    {
        $village = Village::find($id);

        if (!$village) {
            return response()->json(['message' => 'Village not found'], 404);
        }

        $village->delete();

        return response()->json(['message' => 'Village deleted successfully']);
    }
}