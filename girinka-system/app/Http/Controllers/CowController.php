<?php

namespace App\Http\Controllers;

use App\Models\Cow;
use App\Http\Requests\StoreCowRequest;
use Illuminate\Http\Request;

class CowController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
{
    $cows = Cow::with('beneficiary.user')->get();

    return response()->json($cows);
}

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCowRequest $request)
    {
        $cow = Cow::create($request->validated());

        \App\Models\Notification::notifyAdmins(
    'New Cow Registered',
    "{$request->user()->name} registered a new cow (Tag: {$cow->tag_number}).",
    $cow->id
);

        return response()->json([
            'message' => 'Cow registered successfully',
            'cow' => $cow,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $cow = Cow::with(['beneficiary', 'calves', 'healthRecords', 'vaccinations', 'treatments'])->find($id);

        if (!$cow) {
            return response()->json(['message' => 'Cow not found'], 404);
        }

        return response()->json($cow);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $cow = Cow::find($id);

        if (!$cow) {
            return response()->json(['message' => 'Cow not found'], 404);
        }

        $cow->update($request->all());

        \App\Models\Notification::notifyAdmins(
    'Cow Updated',
    "{$request->user()->name} updated cow (Tag: {$cow->tag_number}).",
    $cow->id
);

        return response()->json([
            'message' => 'Cow updated successfully',
            'cow' => $cow,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $cow = Cow::find($id);

        if (!$cow) {
            return response()->json(['message' => 'Cow not found'], 404);
        }

        $cow->delete();

        return response()->json(['message' => 'Cow deleted successfully']);
    }
    public function myCows(Request $request)
{
    $beneficiary = $request->user()->beneficiary;

    if (!$beneficiary) {
        return response()->json(['message' => 'No beneficiary record linked to this account'], 404);
    }

    $cows = $beneficiary->cows()->with('calves')->get();

    return response()->json($cows);
}
}