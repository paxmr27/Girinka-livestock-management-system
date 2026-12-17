<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreHealthRecordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'cow_id' => 'required|exists:cows,id',
            'visit_id' => 'nullable|exists:veterinary_visits,id',
            'health_status' => 'required|string|max:100',
            'description' => 'nullable|string',
            'record_date' => 'required|date',
        ];
    }
}