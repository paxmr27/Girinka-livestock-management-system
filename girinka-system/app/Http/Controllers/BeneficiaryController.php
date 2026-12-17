<?php

namespace App\Http\Controllers;

use App\Models\Beneficiary;
use App\Http\Requests\StoreBeneficiaryRequest;
use Illuminate\Http\Request;

class BeneficiaryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
$beneficiaries = Beneficiary::with(['user', 'village.sector'])->get();
        return response()->json($beneficiaries);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBeneficiaryRequest $request)
    {
        $beneficiary = Beneficiary::create($request->validated());
\App\Models\Notification::notifyAdmins(
    'New Beneficiary Registered',
    "{$request->user()->name} registered a new beneficiary (ID: {$beneficiary->id}).",
    $beneficiary->id
);
        return response()->json([
            'message' => 'Beneficiary created successfully',
            'beneficiary' => $beneficiary,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $beneficiary = Beneficiary::with(['user', 'village', 'cows'])->find($id);

        if (!$beneficiary) {
            return response()->json(['message' => 'Beneficiary not found'], 404);
        }

        return response()->json($beneficiary);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $beneficiary = Beneficiary::find($id);

        if (!$beneficiary) {
            
            return response()->json(['message' => 'Beneficiary not found'], 404);
        }

        $beneficiary->update($request->all());
        \App\Models\Notification::notifyAdmins(
    'Beneficiary Updated',
    "{$request->user()->name} updated beneficiary ID {$beneficiary->id}.",
    $beneficiary->id
);

        return response()->json([
            'message' => 'Beneficiary updated successfully',
            'beneficiary' => $beneficiary,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $beneficiary = Beneficiary::find($id);

        if (!$beneficiary) {
            return response()->json(['message' => 'Beneficiary not found'], 404);
        }

        $beneficiary->delete();

        return response()->json(['message' => 'Beneficiary deleted successfully']);
    }
}