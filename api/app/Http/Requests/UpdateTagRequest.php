<?php

namespace App\Http\Requests;

use App\Models\Tag;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTagRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required', 'string', 'min:3', 'max:100',
                Rule::unique(Tag::class)->ignore($this->name, 'name'),
            ],
            'slug' => [
                'sometimes',
                'nullable',
                'regex:/^[a-z0-9-]+$/',
                'max:100',
                Rule::unique(Tag::class)->ignore($this->slug, 'slug'),
            ],
        ];
    }
}
