<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UserValidate extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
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
            'name' => ['required', 'min: 1', 'max: 255'],
            'email' => ['required', 'email',],
            'phone' => ['required', 'phone'],
            'image' => ['required'],
            'address' => ['required', 'max: 255'],
            'password' => ['required', 'min: 4', 'max: 255']
        ];
    }

    public function messages()
    {
        return [
            'name.required' => 'Tên người dùng không được để trống',
            'name.min' => 'Tên người dùng phải có ít nhất 1 ký tự',
            'name.max' => 'Tên người dùng không quá 255 ký tự',
            'email.required' => 'Email không được để trống',
            'email.email' => 'Email không đúng định dạng',
            'phone.required' => 'Số điện thoại không được để trống',
            'phone.phone' => 'Số điện thoại phải là số',
            'image.required' => 'Hình ảnh người dùng không được để trống',
            'address.required' => 'Địa chỉ không được để trống',
            'address.max' => 'Địa chỉ không quá 255 ký tự',
            'password.required' => 'Mật khẩu không được để trống',
            'password.min' => 'Mật khẩu phải có ít nhất 4 ký tự',
            'password.max' => 'Mật khẩu không quá 255 ký tự',
        ];
    }
}
