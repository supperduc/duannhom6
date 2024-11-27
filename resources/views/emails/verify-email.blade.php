</html>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
    <style>
        @import url("https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,100..900;1,100..900&family=Roboto:wght@300;400;500;700&display=swap");
        @import url("https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,100..900;1,100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&family=Roboto:wght@300;400;500;700&display=swap");

        * {
            a {
                text-decoration: none;
            }
        }

        body {
            font-family: "Albert Sans", sans-serif;
            background-color: #000000;
        }

        .container {
            width: 400px;
            height: 647px;
            margin: 0 auto;
            background-color: white;
        }

        .img {
            height: 280px;
            background-color: #ff4040;
            user-select: none;
        }

        img {
            width: 370px;
            height: auto;
            object-fit: contain;
            margin: 0 auto;
            display: flex;
            filter: brightness(0) invert(1);
            -webkit-filter: brightness(0) invert(1);
        }

        h2 {
            margin: 30px 40px 0;
            font-size: 37px;
            text-align: center;
        }

        .title {
            text-align: center;
            margin: 18px 50px 30px;
            font-weight: inherit;
            line-height: 23px;
            font-size: 14px;
            font-family: "Inter Tight", sans-serif;
            color: #555555;
        }

        .submit {
            display: flex;
            margin: 40px auto 16px;
            justify-content: center;
        }

        .submit a {
            color: white;
            font-weight: 700;
            background-color: #ff4040;
            font-family: "Inter Tight", sans-serif;
            padding: 12px 40px 15px;
            border-radius: 7px;
        }

        .note {
            margin: 0 auto;
            text-align: center;
            font-family: "Inter Tight", sans-serif;
            font-size: 14px;
            color: #555555;
        }

        .note a {
            color: black;
        }

        @media screen and (max-width: 768px) {
            h2 {
                margin: 20px 40px 0;
            }

            .title {
                margin: 18px 38px 30px;
            }

            .submit a {
                padding: 12px 80px 15px;
            }
        }
    </style>
</head>

<body>
    <div class="container">
        <!-- Logo website -->
        <div class="img">
            <img src="/public/images/logo/logo-light.png" alt="" />
        </div>
        <!-- Tiêu đề -->
        <h2>Cảm ơn bạn đã đăng ký</h2>
        <div class="title">
            <p>
                Để hoàn tất đăng ký, hãy nhấp vào nút xác minh phía dưới để
                xác minh tài khoản của bạn. Điều này giúp cho tài khoản của
                bạn sẽ được an toàn.
            </p>
        </div>
        <!-- Nút xác minh -->
        <div class="submit">
            <a href="{{ $url }}">Xác minh tài khoản</a>
        </div>
        <p class="note">
            hoặc <b><a href="{{ route('login') }}">đăng nhập</a></b> tài khoản của bạn
        </p>
    </div>
</body>

</html>
