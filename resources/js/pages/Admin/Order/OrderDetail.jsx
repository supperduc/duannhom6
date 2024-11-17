import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function OrderDetail() {
    const { orderId } = useParams();

    const [orderDetail, setOrderDetail] = useState(null);

    const fetchOrderDetail = async () => {
        try {
            const response = await axios.get(`/api/orders/${orderId}`);

            setOrderDetail({
                name: response.data.name,
                email: response.data.email,
                phone: response.data.phone,
                date: response.data.date,
                items: response.data.items,
                status: response.data.status,
                paymentInfo: response.data.paymentInfo,
                subtotal: response.data.subtotal,
                shippingCost: response.data.shippingCost,
                grandTotal: response.data.grandTotal,
            });
        } catch (error) {
            console.error("Error fetching order data:", error);
        }
    };

    useEffect(() => {
        fetchOrderDetail();
    }, [orderId]);

    if (!orderDetail) return <p>Loading...</p>;

    return (
        <div className="dashboard-page-content">
            <div className="card rounded-4">
                <header className="card-header bg-transparent p-7">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <span>
                                <i className="fa-solid fa-calendar me-3"></i>
                                {orderDetail.date}
                            </span>
                            <br />
                            <small className="text-muted">
                                Order ID: {orderId}
                            </small>
                        </div>
                    </div>
                </header>

                <div className="card-body p-7">
                    <div className="col-md-4 d-flex align-items-center">
                        <div className="icon-wrap me-3">
                            <span class="rounded-circle px-6 py-5 bg-green-light me-6 text-green d-inline-block">
                                <i class="fas fa-user px-1"></i>
                            </span>
                        </div>
                        <div>
                            <h6>Khách hàng</h6>
                            <p>
                                {orderDetail.name} <br />
                                {orderDetail.email} <br />
                                {orderDetail.phone}
                            </p>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-borderless">
                            <thead>
                                <tr>
                                    <th>Product ID</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
                                    <th>Total Price</th>
                                    <th>Size</th>
                                    <th>Color</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orderDetail.items.map((item) => (
                                    <tr key={item.product_id}>
                                        <td>{item.product_id}</td>
                                        <td>{item.quantity}</td>
                                        <td>${item.price}</td>
                                        <td>${item.total_price}</td>
                                        <td>{item.size}</td>
                                        <td>{item.color}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderDetail;
