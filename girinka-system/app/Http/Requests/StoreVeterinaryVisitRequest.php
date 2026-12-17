<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreVeterinaryVisitRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'cow_id' => 'required|exists:cows,id',
            'veterinarian_id' => 'required|exists:users,id',
            'scheduled_date' => 'required|date',
            'status' => 'nullable|in:scheduled,completed,missed',
            'notes' => 'nullable|string',
        ];
    }
}