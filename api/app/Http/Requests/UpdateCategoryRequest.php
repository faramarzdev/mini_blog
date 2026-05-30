<?php

namespace App\Http\Requests;

use App\Models\Category;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:3', 'max:100'],
            'slug' => [
                'sometimes',
                'nullable',
                'regex:/^[a-z0-9-]+$/',
                'max:100',
                Rule::unique(Category::class)->ignore($this->slug, 'slug'),
            ],
            'description' => ['string', 'max:500'],

        ];
    }
}
