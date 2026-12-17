<?php

namespace App\Http\Controllers;

use App\Models\Sector;
use Illuminate\Http\Request;

class SectorController extends Controller
{
    public function index()
    {
        return response()->json(Sector::orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100|unique:sectors,name',
        ]);

        $sector = Sector::create($validated);

        return response()->json([
            'message' => 'Sector added successfully',
            'sector' => $sector,
        ], 201);
    }

    public function destroy(string $id)
    {
        $sector = Sector::find($id);

        if (!$sector) {
            return response()->json(['message' => 'Sector not found'], 404);
        }

        $sector->delete();

        return response()->json(['message' => 'Sector deleted successfully']);
    }
}