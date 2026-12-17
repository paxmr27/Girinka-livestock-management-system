<?php

namespace App\Http\Controllers;

use App\Models\VeterinaryVisit;
use App\Http\Requests\StoreVeterinaryVisitRequest;
use Illuminate\Http\Request;

class VeterinaryVisitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $visits = VeterinaryVisit::with(['cow', 'veterinarian'])->get();

        return response()->json($visits);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreVeterinaryVisitRequest $request)
{
    $visit = VeterinaryVisit::create($request->validated());

    \App\Models\Notification::create([
        'user_id' => $visit->veterinarian_id,
        'type' => 'vet_visit',
        'title' => 'New Visit Scheduled',
        'message' => "You have a visit scheduled on {$visit->scheduled_date} for cow #{$visit->cow_id}.",
        'related_id' => $visit->id,
    ]);

    return response()->json([
        'message' => 'Veterinary visit scheduled successfully',
        'visit' => $visit,
    ], 201);
}

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $visit = VeterinaryVisit::with(['cow', 'veterinarian', 'healthRecords', 'vaccinations', 'treatments'])->find($id);

        if (!$visit) {
            return response()->json(['message' => 'Veterinary visit not found'], 404);
        }

        return response()->json($visit);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $visit = VeterinaryVisit::find($id);

        if (!$visit) {
            return response()->json(['message' => 'Veterinary visit not found'], 404);
        }

        $visit->update($request->all());

        return response()->json([
            'message' => 'Veterinary visit updated successfully',
            'visit' => $visit,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $visit = VeterinaryVisit::find($id);

        if (!$visit) {
            return response()->json(['message' => 'Veterinary visit not found'], 404);
        }

        $visit->delete();

        return response()->json(['message' => 'Veterinary visit deleted successfully']);
    }
}