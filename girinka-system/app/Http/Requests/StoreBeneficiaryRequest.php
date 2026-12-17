<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreBeneficiaryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => 'required|exists:users,id',
            'village_id' => 'required|exists:villages,id',
            'national_id' => 'required|string|max:20|unique:beneficiaries,national_id',
            'household_size' => 'required|integer|min:1',
            'address_details' => 'nullable|string|max:255',
            'registration_date' => 'required|date',
        ];
    }
}