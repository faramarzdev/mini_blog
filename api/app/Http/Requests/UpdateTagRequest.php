<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTagRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|min:3|max:100|unique:tags,name',
            'slug' => [
                'sometimes',
                'regex:/^[a-z0-9-]+$/',
                'max:100',
                'unique:tags,slug',
            ],
        ];
    }
}
