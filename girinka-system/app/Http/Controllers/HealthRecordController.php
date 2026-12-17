<?php

namespace App\Http\Controllers;

use App\Models\CowHealthRecord;
use App\Http\Requests\StoreHealthRecordRequest;
use Illuminate\Http\Request;

class HealthRecordController extends Controller
{
    public function index()
    {
        $records = CowHealthRecord::with(['cow', 'visit'])->get();

        return response()->json($records);
    }

    public function store(StoreHealthRecordRequest $request)
    {
        $record = CowHealthRecord::create($request->validated());

        return response()->json([
            'message' => 'Health record added successfully',
            'record' => $record,
        ], 201);
    }

    public function show(string $id)
    {
        $record = CowHealthRecord::with(['cow', 'visit'])->find($id);

        if (!$record) {
            return response()->json(['message' => 'Health record not found'], 404);
        }

        return response()->json($record);
    }

    public function update(Request $request, string $id)
    {
        $record = CowHealthRecord::find($id);

        if (!$record) {
            return response()->json(['message' => 'Health record not found'], 404);
        }

        $record->update($request->all());

        return response()->json([
            'message' => 'Health record updated successfully',
            'record' => $record,
        ]);
    }

    public function destroy(string $id)
    {
        $record = CowHealthRecord::find($id);

        if (!$record) {
            return response()->json(['message' => 'Health record not found'], 404);
        }

        $record->delete();

        return response()->json(['message' => 'Health record deleted successfully']);
    }
}