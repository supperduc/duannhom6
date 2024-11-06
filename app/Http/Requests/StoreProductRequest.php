<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [

                'name'=>['required','string','max:255'],
                'price'=>['required','integer','min:0'],
                'image'=>['required','image','mimes:jpeg,png,jpg,gif','max:2048'],
                'describe'=>['required','string'],

        ];
    }
    public function messages(): array
    {
        return [
            'name.required'=> 'Trường tên là bắt buộc',
            'name.string'=>'Tên phải là chuỗi ký tự',
            'name.max'=>'Tên không vượt quá 255 ký tự',
            'price.required'=>'Giá là bắt buộc',
            'price.integer'=>'Giá là số nguyên',
            'price.min'=>'Giá nhỏ nhất là 0',
            'image.required'=>'Tệp là bắt buộc',
            'image.image'=>'Tệp bắt buộc là hình ảnh',
            'image.mimes'=>'Hình ảnh là các tệp loại:jpeg,png,jpg,gif',
            'image.max'=>'kích thước ảnh không vượt quá 2048 kylobytes',
            'describe.required'=>'Mô tả là bắt buộc',
            'describe.string'=>'Mô tả là chuỗi ký tự',
        ];
    }
}
