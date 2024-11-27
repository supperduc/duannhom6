<h1>Order Confirmation</h1>
<p>Dear {{ $order->name }},</p>
<p>Thank you for your order!</p>
<p><strong>Order Details:</strong></p>
<ul>
    <li>Order Code: {{ $order->order_code }}</li>
    <li>Status: {{ $order->status }}</li>
    <li>Total Price: {{ $order->order_price }}</li>
</ul>
<p>We will contact you soon with further details.</p>
<p>Thank you for shopping with us!</p>
