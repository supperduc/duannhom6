import { notification } from 'antd'
import { Button, Col, Row, Select } from 'antd'
import { Form } from 'antd'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function OrderDetail() {
    const [form] = Form.useForm()
    const [orderDetail, setOrderDetail] = useState([])
    const [products, setProducts] = useState()
    const { id } = useParams()

    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

    const fetchOrder = async () => {
        try {
            let { data } = await axios.get(`/api/orders/${id}`)
            setOrderDetail(data)
            form.setFieldValue('status', data.status)
            const productIds = data?.items.map(item => item.product_id);
            let res = await axios.post('/api/products/bulk', { ids: productIds });
            setProducts(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchOrder()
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
                                    {days[new Date(orderDetail?.created_at).getDay()]}, {new Date(orderDetail?.created_at).getDate()} Tháng {new Date(orderDetail?.created_at).getMonth()}, {new Date(orderDetail?.created_at).getFullYear()}, {new Date(orderDetail?.created_at).getHours()}:{new Date(orderDetail?.created_at).getMinutes()}
                                </span>
                                <br />
                                <small className="text-muted">Mã đơn hàng: {orderDetail.order_code}</small>
                            </div>
                            <div class="col-md-6 ml-auto d-flex justify-content-md-end flex-wrap">
                                <Form
                                    name='form'
                                    form={form}
                                    onFinish={async (value) => {
                                        try {
                                            await axios.post(`/api/orders/${id}/update-status`, value)
                                            notification.success({
                                                message: 'Cập nhật trạng thái đơn hàng thành công',
                                            })
                                            fetchOrder()
                                        } catch (error) {
                                            console.log(error)
                                        }
                                    }}
                                >
                                    <Row gutter={[24, 24]}>
                                        <Col md={16}>
                                            <Form.Item
                                                name='status'
                                            >
                                                <Select
                                                    size='large'
                                                    style={{ width: 200 }}
                                                    options={[
                                                        { value: 'cxn', label: 'Chờ xác nhận' },
                                                        { value: 'clh', label: 'Chờ liên hệ' },
                                                        { value: 'dgh', label: 'Đang giao hàng' },
                                                        { value: 'ghtc', label: 'Giao hàng thành công' },
                                                        { value: 'dh', label: 'Đã hủy' },
                                                    ]}
                                                />
                                            </Form.Item>
                                        </Col>
                                        <Col md={8}>
                                            <Form.Item>
                                                <Button size='large' type="primary" htmlType='submit'>Save</Button>
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                </Form>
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
                                        <p className="mb-2">Tên: {orderDetail.name}</p>
                                        <p className="mb-4">Số điện thoại: {orderDetail.phone}</p>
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
                                        <p className="mb-4">Địa chỉ: {orderDetail.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="table-responsive">
                                <table className="table table-borderless">
                                    <thead>
                                        <tr>
                                            <th>Sản phẩm</th>
                                            <th>Màu</th>
                                            <th>Size</th>
                                            <th>Đơn giá</th>
                                            <th>Số lượng</th>
                                            <th className="text-end">Tổng</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderDetail?.items?.map(item => {
                                            const product = products?.find(product => product.id === item.product_id)
                                            return (
                                                <tr key={item.id}>
                                                    <td>
                                                        <div className="d-flex align-items-center flex-nowrap">
                                                            <a title="Đầm cotton hoa">
                                                                <img src={`/storage/${product?.image[0]}`} alt="Đầm cotton hoa" className="lazy-image" width={60} height={80} />
                                                            </a>
                                                            <a title="Đầm cotton hoa" className="ms-6">
                                                                <p className="fw-semibold text-body-emphasis mb-0">
                                                                    {product?.name}
                                                                </p>
                                                            </a>
                                                        </div>
                                                    </td>
                                                    <td>{item?.color.charAt(0).toUpperCase() + item?.color.slice(1)}</td>
                                                    <td>{item.size}</td>
                                                    <td>{Number(item.price).toLocaleString()} đ</td>
                                                    <td>{item.quantity}</td>
                                                    <td className="text-end">{Number(item.total_price).toLocaleString()} đ</td>
                                                </tr>
                                            )
                                        })}

                                        {/* Thêm các sản phẩm khác */}
                                        <tr>
                                            <td colSpan={12}>
                                                <div className="d-flex flex-column align-items-end justify-content-end">
                                                    <div className="mw-40 w-40">
                                                        <div className="d-flex w-100">
                                                            <span className="d-inline-block w-50">Tạm tính:</span>
                                                            <span className="d-inline-block w-50 text-end fw-normal">{orderDetail?.items?.reduce((total, item) => total + item.total_price, 0).toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="d-flex w-100">
                                                            <span className="d-inline-block w-50">Phí vận chuyển:</span>
                                                            <span className="d-inline-block w-50 text-end fw-normal">{Number('20000').toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="d-flex w-100 mb-5">
                                                            <span className="d-inline-block w-50">Tổng cộng:</span>
                                                            <span className="d-inline-block w-50 text-end fs-5 fw-semibold">{Number(orderDetail.order_price).toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="d-flex w-100">
                                                            <span className="d-inline-block w-50 text-muted">Trạng thái:</span>
                                                            <span className="d-inline-block w-50 text-end fs-20 fw-semibold">
                                                                {orderDetail?.status !== 'dh' ? (
                                                                    <span className="badge rounded-pill alert alert-success text-success fs-12px px-4 py-3">{orderDetail.status === 'dgh'
                                                                        ? 'Đang giao hàng'
                                                                        : orderDetail.status === 'cxn' ? "Chờ xác nhận"
                                                                            : orderDetail.status === 'clh' ? 'Chờ liên hệ'
                                                                                : 'Giao hàng thành công'}</span>
                                                                ) : (
                                                                    <span className="badge rounded-pill alert alert-warning text-warning fs-12px px-4 py-3">Đã hủy</span>
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            {/* <div className="col-lg-4 offset-lg-1">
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
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default OrderDetail
