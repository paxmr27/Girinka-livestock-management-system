<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTreatmentRequest extends FormRequest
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
            'diagnosis' => 'required|string|max:255',
            'treatment_given' => 'required|string',
            'treatment_date' => 'required|date',
        ];
    }
}