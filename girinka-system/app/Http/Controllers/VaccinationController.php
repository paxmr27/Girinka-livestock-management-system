<?php

namespace App\Http\Controllers;

use App\Models\Vaccination;
use App\Http\Requests\StoreVaccinationRequest;
use Illuminate\Http\Request;

class VaccinationController extends Controller
{
    public function index()
    {
        $vaccinations = Vaccination::with(['cow', 'visit'])->get();

        return response()->json($vaccinations);
    }

    public function store(StoreVaccinationRequest $request)
    {
        $vaccination = Vaccination::create($request->validated());

        return response()->json([
            'message' => 'Vaccination recorded successfully',
            'vaccination' => $vaccination,
        ], 201);
    }

    public function show(string $id)
    {
        $vaccination = Vaccination::with(['cow', 'visit'])->find($id);

        if (!$vaccination) {
            return response()->json(['message' => 'Vaccination not found'], 404);
        }

        return response()->json($vaccination);
    }

    public function update(Request $request, string $id)
    {
        $vaccination = Vaccination::find($id);

        if (!$vaccination) {
            return response()->json(['message' => 'Vaccination not found'], 404);
        }

        $vaccination->update($request->all());

        return response()->json([
            'message' => 'Vaccination updated successfully',
            'vaccination' => $vaccination,
        ]);
    }

    public function destroy(string $id)
    {
        $vaccination = Vaccination::find($id);

        if (!$vaccination) {
            return response()->json(['message' => 'Vaccination not found'], 404);
        }

        $vaccination->delete();

        return response()->json(['message' => 'Vaccination deleted successfully']);
    }
}