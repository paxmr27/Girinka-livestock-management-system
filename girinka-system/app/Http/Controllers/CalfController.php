<?php

namespace App\Http\Controllers;

use App\Models\Calf;
use App\Http\Requests\StoreCalfRequest;
use Illuminate\Http\Request;

class CalfController extends Controller
{
    public function index()
    {
        $calves = Calf::with('motherCow')->get();

        return response()->json($calves);
    }

    public function store(StoreCalfRequest $request)
    {
        $calf = Calf::create($request->validated());

        return response()->json([
            'message' => 'Calf registered successfully',
            'calf' => $calf,
        ], 201);
    }

    public function show(string $id)
    {
        $calf = Calf::with(['motherCow', 'passOnRecords'])->find($id);

        if (!$calf) {
            return response()->json(['message' => 'Calf not found'], 404);
        }

        return response()->json($calf);
    }

    public function update(Request $request, string $id)
    {
        $calf = Calf::find($id);

        if (!$calf) {
            return response()->json(['message' => 'Calf not found'], 404);
        }

        $calf->update($request->all());

        return response()->json([
            'message' => 'Calf updated successfully',
            'calf' => $calf,
        ]);
    }

    public function destroy(string $id)
    {
        $calf = Calf::find($id);

        if (!$calf) {
            return response()->json(['message' => 'Calf not found'], 404);
        }

        $calf->delete();

        return response()->json(['message' => 'Calf deleted successfully']);
    }
}