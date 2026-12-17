<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StorePassOnRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'calf_id' => 'required|exists:calves,id',
            'from_beneficiary_id' => 'required|exists:beneficiaries,id',
            'to_beneficiary_id' => 'required|exists:beneficiaries,id|different:from_beneficiary_id',
            'notes' => 'nullable|string',
        ];
    }
}