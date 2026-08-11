<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class SendOtpRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => ['required_without:phone_number', 'email', 'exists:users,email'],
            'phone_number' => ['required_without:email', 'string', 'exists:users,phone_number'],
            'type' => ['required', 'string', 'in:login,verification,password_reset'],
        ];
    }
}
