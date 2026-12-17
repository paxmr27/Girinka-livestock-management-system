<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCowRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'beneficiary_id' => 'required|exists:beneficiaries,id',
            'tag_number' => 'required|string|max:50|unique:cows,tag_number',
            'breed' => 'required|string|max:100',
            'birth_date' => 'required|date|before_or_equal:today',
            'gender' => 'required|in:male,female',
            'distribution_date' => 'required|date',
            'status' => 'nullable|in:active,passed_on,deceased',
        ];
    }
}