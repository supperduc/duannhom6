@component('mail:message')
    #Xác thực email

    Xin chào

    Vui lòng nhấn nút bên dưới để xác thực email của bạn

    @component('mail::button', ['url' => 'http://127.0.0.1:8000/'])
        Xác thực email
    @endcomponent

    Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.

    Cảm ơn, <br>
    {{ config('app.name') }}

@endcomponent
@endcomponent
