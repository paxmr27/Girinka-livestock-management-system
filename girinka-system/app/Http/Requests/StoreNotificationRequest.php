<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNotificationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => 'required|exists:users,id',
            'type' => 'required|in:vet_visit,vaccination,pass_on_deadline,health_alert',
            'title' => 'required|string|max:150',
            'message' => 'required|string',
            'related_id' => 'nullable|integer',
        ];
    }
}