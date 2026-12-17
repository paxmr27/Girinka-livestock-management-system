<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCalfRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'mother_cow_id' => 'required|exists:cows,id',
            'tag_number' => 'required|string|max:50|unique:calves,tag_number',
            'birth_date' => 'required|date|before_or_equal:today',
            'gender' => 'required|in:male,female',
            'status' => 'nullable|in:with_mother,eligible_for_pass_on,passed_on',
        ];
    }
}