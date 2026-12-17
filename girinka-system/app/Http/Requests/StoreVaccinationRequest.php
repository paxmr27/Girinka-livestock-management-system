<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreVaccinationRequest extends FormRequest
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
            'vaccine_name' => 'required|string|max:100',
            'date_administered' => 'required|date',
            'next_due_date' => 'nullable|date|after:date_administered',
        ];
    }
}