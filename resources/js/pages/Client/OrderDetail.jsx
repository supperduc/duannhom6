import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function OrderDetail() {
    const [orderDetails, setOrderDetails] = useState([])
    const { id } = useParams()
    const orderDetail = async () => {
        try {
            const { data } = await axios.get(`/api/orders/${id}`)
            console.log(data)
            setOrderDetails(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        orderDetail()
    }, [id])

    return (
        <main id="content" className="bg-body-tertiary-01 d-flex flex-column main-content">
            <div className="dashboard-page-content">
                <div className="row mb-9 align-items-center justify-content-between">
                    <div className="col-sm-6 mb-8 mb-sm-0">
                        <h2 className="fs-4 mb-0">Danh sách đơn hàng</h2>
                        <p className="mb-0">Thông tin các đơn hàng gần đây.</p>
                    </div>
                </div>
                <div className="card rounded-4">
                    <header className="card-header bg-transparent p-7">
                        <div className="row align-items-center">
                            <div className="col-md-6 mb-lg-0 mb-6">
                                <span className="d-inline-block">
                                    <i className="far fa-calendar me-3" />
                                    Thứ Tư, 13 Tháng 8, 2020, 4:34PM
                                </span>
                                <br />
                                <small className="text-muted">Mã đơn hàng: 3453012</small>
                            </div>
                        </div>
                    </header>
                    <div className="card-body p-7">
                        <div className="row mb-8 mt-4 order-info-wrap">
                            <div className="col-md-4 mb-md-0 mb-7">
                                <div className="d-flex flex-nowrap">
                                    <div className="icon-wrap">
                                        <span className="rounded-circle px-6 py-5 bg-green-light me-6 text-green d-inline-block">
                                            <i className="fas fa-user px-1" />
                                        </span>
                                    </div>
                                    <div className="media-body">
                                        <h6 className="mb-4">Khách hàng</h6>
                                        <p className="mb-2">{orderDetails.name}</p>
                                        <p className="mb-4">{orderDetails.phone}</p>
                                        <a href="#" className="btn-link-custom">Xem hồ sơ</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-md-0 mb-7">
                                <div className="d-flex flex-nowrap">
                                    <div className="icon-wrap">
                                        <span className="rounded-circle p-5 bg-green-light me-6 text-green d-inline-block">
                                            <i className="fas fa-truck px-2" />
                                        </span>
                                    </div>
                                    <div className="media-body">
                                        <h6 className="mb-4">Thông tin đơn hàng</h6>
                                        <p className="mb-4">
                                            Vận chuyển: Fargo express <br />
                                            Phương thức thanh toán: Thẻ <br />
                                            Trạng thái: Mới
                                        </p>
                                        <a href="#" className="btn-link-custom">Tải thông tin</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="d-flex flex-nowrap">
                                    <div className="icon-wrap">
                                        <span className="rounded-circle p-5 bg-green-light me-6 text-green d-inline-block">
                                            <i className="fas fa-truck px-2" />
                                        </span>
                                    </div>
                                    <div className="media-body">
                                        <h6 className="mb-4">Giao đến</h6>
                                        <p className="mb-4">{orderDetails.address}</p>
                                        <a href="#" className="btn-link-custom">Xem hồ sơ</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-7">
                                <div className="table-responsive">
                                    <table className="table table-borderless">
                                        <thead>
                                            <tr>
                                                <th>Sản phẩm</th>
                                                <th>Đơn giá</th>
                                                <th>Số lượng</th>
                                                <th className="text-end">Tổng</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <div className="d-flex align-items-center flex-nowrap">
                                                        <a href="../shop/product-details-v1.html" title="Đầm cotton hoa">
                                                            <img src="#" data-src="../assets/images/products/product-03-75x100.jpg" alt="Đầm cotton hoa" className="lazy-image" width={60} height={80} />
                                                        </a>
                                                        <a href="../shop/product-details-v1.html" title="Đầm cotton hoa" className="ms-6">
                                                            <p className="fw-semibold text-body-emphasis mb-0">
                                                                Đầm cotton hoa</p>
                                                        </a>
                                                    </div>
                                                </td>
                                                <td>$44.25</td>
                                                <td>2</td>
                                                <td className="text-end">$88.50</td>
                                            </tr>
                                            {/* Thêm các sản phẩm khác */}
                                            <tr>
                                                <td colSpan={4}>
                                                    <div className="d-flex flex-column align-items-end justify-content-end">
                                                        <div className="mw-40 w-40">
                                                            <div className="d-flex w-100">
                                                                <span className="d-inline-block w-50">Tạm tính:</span>
                                                                <span className="d-inline-block w-50 text-end fw-normal">$973.35</span>
                                                            </div>
                                                            <div className="d-flex w-100">
                                                                <span className="d-inline-block w-50">Phí vận chuyển:</span>
                                                                <span className="d-inline-block w-50 text-end fw-normal">$10.00</span>
                                                            </div>
                                                            <div className="d-flex w-100 mb-5">
                                                                <span className="d-inline-block w-50">Tổng cộng:</span>
                                                                <span className="d-inline-block w-50 text-end fs-5 fw-semibold">$983.00</span>
                                                            </div>
                                                            <div className="d-flex w-100">
                                                                <span className="d-inline-block w-50 text-muted">Trạng thái:</span>
                                                                <span className="d-inline-block w-50 text-end fs-20 fw-semibold">
                                                                    <span className="badge rounded-pill alert alert-success text-success fs-12px px-4 py-3">Đã thanh toán</span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="col-lg-4 offset-lg-1">
                                <div className="box shadow-sm bg-body-tertiary p-6">
                                    <h6 className="mb-6">Thông tin thanh toán</h6>
                                    <div>
                                        <div className="d-flex">
                                            <div className="me-4">
                                                <img src="../assets/images/dashboard/master-card.png" className="border" alt="Card" width={28} />
                                            </div>
                                            <p className="mb-0"> Master Card **** ****4768</p>
                                        </div>
                                        <p className="mb-0">
                                            Tên doanh nghiệp: Grand Market LLC <br />
                                            SĐT: +1 (800) 555-154-52
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default OrderDetail
