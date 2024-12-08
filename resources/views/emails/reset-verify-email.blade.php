<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Xác nhận lại email</title>
</head>

<body
    style="margin: 0; padding: 0; background-color: #000000; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%"
        style="background-color: #000000; color: #555555;">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <!-- Container -->
                <table align="center" border="0" cellpadding="0" cellspacing="0" width="400"
                    style="background-color: white; border-radius: 10px; overflow: hidden;">
                    <!-- Logo Section -->
                    <tr>
                        <td align="center" style="background-color: #ff4040; padding: 40px 0;">
                            <img src="https://sv1.anhsieuviet.com/2024/11/28/logo-white-cleaned.png" alt="Logo"
                                style="width: 300px; height: auto;">
                        </td>
                    </tr>
                    <!-- Title -->
                    <tr>
                        <td style="padding: 30px 40px 0; text-align: center;">
                            <h2 style="font-size: 24px; margin: 0; color: #333333;">Hình như bạn vừa yêu cầu email xác
                                nhận?</h2>
                        </td>
                    </tr>
                    <!-- Description -->
                    <tr>
                        <td
                            style="padding: 20px 40px; text-align: center; color: #555555; font-size: 14px; line-height: 1.5;">
                            <p>Chúng tôi nhận được yêu cầu gửi lại email xác nhận từ bạn? Nếu bạn không yêu cầu, vui
                                lòng bỏ qua email này 😊</p>
                        </td>
                    </tr>
                    <!-- Verification Button -->
                    <tr>
                        <td align="center" style="padding: 20px 0;">
                            <a href="{{ $url }}"
                                style="display: inline-block; padding: 12px 40px; font-weight: bold; text-decoration: none; color: white; background-color: #ff4040; border-radius: 5px;">Xác
                                minh tài khoản</a>
                        </td>
                    </tr>
                    <!-- Alternate Text -->
                    <tr>
                        <td style="text-align: center; font-size: 14px; color: #555555; padding: 0 40px 30px;">
                            hoặc <b><a href="{{ route('login') }}" style="color: black; text-decoration: none;">đăng
                                    nhập</a></b> tài khoản của bạn
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
