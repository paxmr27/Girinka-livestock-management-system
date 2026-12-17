<?php

namespace App\Http\Controllers;

use App\Models\PassOnRecord;
use App\Models\Cow;
use App\Models\Calf;
use App\Http\Requests\StorePassOnRequest;
use Illuminate\Http\Request;

class PassOnRecordController extends Controller
{
    public function index()
{
    $records = PassOnRecord::with([
        'calf',
        'fromBeneficiary.user',
        'toBeneficiary.user',
        'approver',
    ])->get();

    return response()->json($records);
}

    public function store(StorePassOnRequest $request)
    {
        $record = PassOnRecord::create($request->validated());

        return response()->json([
            'message' => 'Pass-on request created successfully',
            'record' => $record,
        ], 201);
    }

    public function show(string $id)
    {
        $record = PassOnRecord::with(['calf', 'fromBeneficiary', 'toBeneficiary', 'approver'])->find($id);

        if (!$record) {
            return response()->json(['message' => 'Pass-on record not found'], 404);
        }

        return response()->json($record);
    }

    public function destroy(string $id)
    {
        $record = PassOnRecord::find($id);

        if (!$record) {
            return response()->json(['message' => 'Pass-on record not found'], 404);
            \App\Models\Notification::create([
    'user_id' => $record->fromBeneficiary->user_id,
    'type' => 'pass_on_deadline',
    'title' => 'Calf Passed On',
    'message' => "Your calf {$calf->tag_number} has been successfully passed on to another beneficiary.",
    'related_id' => $record->id,
]);

\App\Models\Notification::create([
    'user_id' => $record->toBeneficiary->user_id,
    'type' => 'pass_on_deadline',
    'title' => 'You Received a New Cow',
    'message' => "A calf ({$calf->tag_number}) has been passed on to you and registered as a new cow.",
    'related_id' => $record->id,
]);
        }

        $record->delete();

        return response()->json(['message' => 'Pass-on record deleted successfully']);
    }

    /**
     * Approve a pass-on request: creates a new cow for the receiving
     * beneficiary, marks the calf as passed on, and completes the record.
     */
    public function approve(Request $request, string $id)
    {
        $record = PassOnRecord::with('calf')->find($id);

        if (!$record) {
            return response()->json(['message' => 'Pass-on record not found'], 404);
            \App\Models\Notification::create([
    'user_id' => $record->fromBeneficiary->user_id,
    'type' => 'pass_on_deadline',
    'title' => 'Calf Passed On',
    'message' => "Your calf {$calf->tag_number} has been successfully passed on to another beneficiary.",
    'related_id' => $record->id,
]);

\App\Models\Notification::create([
    'user_id' => $record->toBeneficiary->user_id,
    'type' => 'pass_on_deadline',
    'title' => 'You Received a New Cow',
    'message' => "A calf ({$calf->tag_number}) has been passed on to you and registered as a new cow.",
    'related_id' => $record->id,
]);
        }

        if ($record->status !== 'pending') {
            return response()->json(['message' => 'This pass-on record has already been processed'], 422);
        }

        $calf = $record->calf;

        $newCow = Cow::create([
            'beneficiary_id' => $record->to_beneficiary_id,
            'tag_number' => $calf->tag_number,
            'breed' => $calf->motherCow->breed,
            'birth_date' => $calf->birth_date,
            'gender' => $calf->gender,
            'distribution_date' => now(),
            'status' => 'active',
        ]);

        $calf->update(['status' => 'passed_on']);

        $record->update([
            'status' => 'completed',
            'approved_by' => $request->user()->id,
            'pass_on_date' => now(),
        ]);

        return response()->json([
            'message' => 'Pass-on approved successfully. Calf promoted to a full cow.',
            'new_cow' => $newCow,
            'pass_on_record' => $record,
        ]);
    }
}