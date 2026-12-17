<?php

namespace App\Http\Controllers;

use App\Models\Treatment;
use App\Http\Requests\StoreTreatmentRequest;
use Illuminate\Http\Request;

class TreatmentController extends Controller
{
    public function index()
    {
        $treatments = Treatment::with(['cow', 'visit'])->get();

        return response()->json($treatments);
    }

    public function store(StoreTreatmentRequest $request)
    {
        $treatment = Treatment::create($request->validated());

        return response()->json([
            'message' => 'Treatment recorded successfully',
            'treatment' => $treatment,
        ], 201);
    }

    public function show(string $id)
    {
        $treatment = Treatment::with(['cow', 'visit'])->find($id);

        if (!$treatment) {
            return response()->json(['message' => 'Treatment not found'], 404);
        }

        return response()->json($treatment);
    }

    public function update(Request $request, string $id)
    {
        $treatment = Treatment::find($id);

        if (!$treatment) {
            return response()->json(['message' => 'Treatment not found'], 404);
        }

        $treatment->update($request->all());

        return response()->json([
            'message' => 'Treatment updated successfully',
            'treatment' => $treatment,
        ]);
    }

    public function destroy(string $id)
    {
        $treatment = Treatment::find($id);

        if (!$treatment) {
            return response()->json(['message' => 'Treatment not found'], 404);
        }

        $treatment->delete();

        return response()->json(['message' => 'Treatment deleted successfully']);
    }
}