import { Button, Input, notification, Popconfirm, Skeleton } from 'antd'
import axios from 'axios'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function OrderDetail() {
    const [loading, setLoading] = useState(true)
    const [orderDetail, setOrderDetail] = useState({})
    const [note, setNote] = useState('');
    const { id } = useParams()

    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const dayIndex = dayjs(orderDetail?.created_at).day();

    const fetchOrder = async () => {
        try {
            let { data } = await axios.get(`/api/orders/${id}`)
            setOrderDetail(data)
            setLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchOrder()
    }, [id])

    return loading ? (<Skeleton active />) : (
        <main id="content" className="bg-body-tertiary-01 d-flex flex-column main-content">
            <div className="dashboard-page-content">
                <div className="row mb-9 align-items-center justify-content-between">
                    <div className="col-sm-6 mb-8 mb-sm-0">
                        <h2 className="fs-4 mb-0">Danh sách đơn hàng</h2>
                    </div>
                </div>
                <div className="card rounded-4">
                    <header className="card-header bg-transparent p-7">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="mb-lg-0 mb-6">
                                <span className="d-inline-block">
                                    <i className="far fa-calendar me-3" />
                                    {`${days[dayIndex]}, ${dayjs(orderDetail?.created_at).format('D')} Tháng ${dayjs(orderDetail?.created_at).format('M, YYYY, HH:mm')}`}
                                </span>
                                <br />
                                <small className="text-muted">Mã đơn hàng: {orderDetail.order_code}</small>
                            </div>
                            <div className='d-flex gap-5'>
                                {orderDetail?.status === 'donhangdadat' ? (
                                    <Popconfirm
                                        title={
                                            <p>Bạn có chắc chắn về thông tin đơn hàng không?</p>
                                        }
                                        onConfirm={async () => {
                                            if (!note.trim()) { // Kiểm tra nếu ghi chú rỗng
                                                notification.error({
                                                    message: 'Lỗi',
                                                    description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.',
                                                }); // Hiển thị thông báo lỗi
                                                return; // Ngăn không cho thực hiện hành động hủy
                                            }
                                            try {
                                                const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dahuy', note });
                                                if (statusText === 'OK') {
                                                    fetchOrder();
                                                    setNote(''); // Reset ghi chú sau khi hủy
                                                }
                                            } catch (error) {
                                                console.log(error);
                                            }
                                        }}
                                        okText="Có"
                                        cancelText="Không"
                                    >
                                        <Button size='large' type='primary'>Xác nhận thông tin</Button>
                                    </Popconfirm>
                                ) : ''}
                                {orderDetail?.status === 'dahuy' || orderDetail?.status === 'danhan' || orderDetail?.status === 'dangtrahang' || orderDetail?.status === 'trahangthanhcong' ? '' : (
                                    <Popconfirm
                                        title={
                                            <>
                                                <p>Bạn có chắc chắn muốn hủy đơn hàng?</p>
                                                <Input
                                                    required={true}
                                                    placeholder="Nhập ghi chú"
                                                    value={note}
                                                    onChange={(e) => setNote(e.target.value)}
                                                />
                                            </>
                                        }
                                        onConfirm={async () => {
                                            if (!note.trim()) { // Kiểm tra nếu ghi chú rỗng
                                                notification.error({
                                                    message: 'Lỗi',
                                                    description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.',
                                                }); // Hiển thị thông báo lỗi
                                                return; // Ngăn không cho thực hiện hành động hủy
                                            }
                                            try {
                                                const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dahuy', note });
                                                if (statusText === 'OK') {
                                                    fetchOrder();
                                                    setNote(''); // Reset ghi chú sau khi hủy
                                                }
                                            } catch (error) {
                                                console.log(error);
                                            }
                                        }}
                                        okText="Có"
                                        cancelText="Không"
                                    >
                                        <Button size='large' danger >Hủy đơn</Button>
                                    </Popconfirm>
                                )}
                            </div>
                            {orderDetail?.status !== 'danhan' ? '' : (
                                <Popconfirm
                                    title={
                                        <>
                                            <p>Bạn có chắc chắn muốn trả đơn hàng?</p>
                                            <Input
                                                required={true}
                                                placeholder="Nhập ghi chú"
                                                value={note}
                                                onChange={(e) => setNote(e.target.value)}
                                            />
                                        </>
                                    }
                                    onConfirm={async () => {
                                        if (!note.trim()) { // Kiểm tra nếu ghi chú rỗng
                                            notification.error({
                                                message: 'Lỗi',
                                                description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.',
                                            }); // Hiển thị thông báo lỗi
                                            return; // Ngăn không cho thực hiện hành động hủy
                                        }
                                        try {
                                            const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dangtrahang', note });
                                            if (statusText === 'OK') {
                                                fetchOrder();
                                                setNote(''); // Reset ghi chú sau khi hủy
                                            }
                                        } catch (error) {
                                            console.log(error);
                                        }
                                    }}
                                    okText="Có"
                                    cancelText="Không"
                                >
                                    <Button size='large' danger >Trả hàng</Button>
                                </Popconfirm>
                            )}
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
                                        <p className="mb-2">Tên: {orderDetail.address.recipient_name}</p>
                                        <p className="mb-4">Số điện thoại: {orderDetail.address.phone_number}</p>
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
                                        <p className="mb-4">Vận chuyển: Chưa có</p>
                                        <p className="mb-4"> Phương thức thanh toán: {orderDetail.payment_method === 'cod' ? 'Khi giao hàng' : 'VNPAY'}</p>
                                        <div className='d-flex gap-5 align-items'>
                                            <p className="mb-4">Trạng thái:</p>
                                            <span className="d-inline-block text-end fs-20 fw-semibold">
                                                {orderDetail?.status === 'dahuy' ? (
                                                    <span className="badge rounded-pill alert alert-danger text-danger fs-12px px-4 py-2">Đã hủy</span>
                                                ) : orderDetail?.status === 'dangtrahang' ? (
                                                    <span className="badge rounded-pill alert alert-warning text-warning fs-12px px-4 py-2">Đang trả hàng</span>
                                                ) : orderDetail?.status === 'trahangthanhcong' ? (
                                                    <span className="badge rounded-pill alert alert-success text-success fs-12px px-4 py-2">Trả hàng thành công</span>
                                                ) : (
                                                    <span className="badge rounded-pill alert alert-success text-success fs-12px px-4 py-2">
                                                        {orderDetail.status === 'donhangdadat' ? 'Đơn hàng đã đặt' :
                                                            orderDetail.status === 'daxacnhanthongtintt' ? 'Đã xác nhận thông tin thanh toán' :
                                                                orderDetail.status === 'danhan' ? 'Đã nhận' : 'Đã giao hàng'}
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                        {orderDetail?.status === 'dahuy' ? <p className="mb-4">Lý do hủy: {orderDetail?.note}</p> : ''}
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
                                        <p className="mb-4">Địa chỉ: {`${orderDetail.address.street_address}, ${orderDetail.address.district}, ${orderDetail.address.city}`}</p>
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
                                        {orderDetail?.order_items?.map(item => {
                                            return (
                                                <tr key={item.id}>
                                                    <td>
                                                        <div className="d-flex align-items-center flex-nowrap">
                                                            <a title="Đầm cotton hoa">
                                                                <img src={`/storage/${item.product?.image[0]}`} alt="Product Image" className="lazy-image" width={60} height={80} />
                                                            </a>
                                                            <a title="Đầm cotton hoa" className="ms-6">
                                                                <p className="fw-semibold text-body-emphasis mb-0">
                                                                    {item.product?.name}
                                                                </p>
                                                            </a>
                                                        </div>
                                                    </td>
                                                    <td><span style={{
                                                        border: '1px solid black',
                                                        width: '50px',
                                                        display: 'inline-block',
                                                        height: '15px',
                                                        background: `#${item.color}`
                                                    }}></span></td>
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
                                                            <span className="d-inline-block w-50 text-end fw-normal">{orderDetail?.order_items?.reduce((total, item) => total + item.total_price, 0).toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="d-flex w-100">
                                                            <span className="d-inline-block w-50">Phí vận chuyển:</span>
                                                            <span className="d-inline-block w-50 text-end fw-normal">{Number('50000').toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="d-flex w-100 mb-5">
                                                            <span className="d-inline-block w-50">Tổng cộng:</span>
                                                            <span className="d-inline-block w-50 text-end fs-5 fw-semibold">{(Number(orderDetail.order_price) + 50000).toLocaleString()} đ</span>
                                                        </div>
                                                        <div className='d-flex justify-content-end'>
                                                            {orderDetail?.status === 'dahuy' || orderDetail?.status === 'danhan' || orderDetail?.status === 'dangtrahang' || orderDetail?.status === 'trahangthanhcong' ? '' : (
                                                                <Popconfirm
                                                                    title={
                                                                        <>
                                                                            <p>Bạn có chắc chắn muốn hủy đơn hàng?</p>
                                                                            <Input
                                                                                required={true}
                                                                                placeholder="Nhập ghi chú"
                                                                                value={note}
                                                                                onChange={(e) => setNote(e.target.value)}
                                                                            />
                                                                        </>
                                                                    }
                                                                    onConfirm={async () => {
                                                                        if (!note.trim()) { // Kiểm tra nếu ghi chú rỗng
                                                                            notification.error({
                                                                                message: 'Lỗi',
                                                                                description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.',
                                                                            }); // Hiển thị thông báo lỗi
                                                                            return; // Ngăn không cho thực hiện hành động hủy
                                                                        }
                                                                        try {
                                                                            const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dahuy', note });
                                                                            if (statusText === 'OK') {
                                                                                fetchOrder();
                                                                                setNote(''); // Reset ghi chú sau khi hủy
                                                                            }
                                                                        } catch (error) {
                                                                            console.log(error);
                                                                        }
                                                                    }}
                                                                    okText="Có"
                                                                    cancelText="Không"
                                                                >
                                                                    <Button size='large' danger >Hủy đơn</Button>
                                                                </Popconfirm>
                                                            )}
                                                            {orderDetail?.status !== 'danhan' ? '' : (
                                                                <Popconfirm
                                                                    title={
                                                                        <>
                                                                            <p>Bạn có chắc chắn muốn trả đơn hàng?</p>
                                                                            <Input
                                                                                required={true}
                                                                                placeholder="Nhập ghi chú"
                                                                                value={note}
                                                                                onChange={(e) => setNote(e.target.value)}
                                                                            />
                                                                        </>
                                                                    }
                                                                    onConfirm={async () => {
                                                                        if (!note.trim()) { // Kiểm tra nếu ghi chú rỗng
                                                                            notification.error({
                                                                                message: 'Lỗi',
                                                                                description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.',
                                                                            }); // Hiển thị thông báo lỗi
                                                                            return; // Ngăn không cho thực hiện hành động hủy
                                                                        }
                                                                        try {
                                                                            const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dangtrahang', note });
                                                                            if (statusText === 'OK') {
                                                                                fetchOrder();
                                                                                setNote(''); // Reset ghi chú sau khi hủy
                                                                            }
                                                                        } catch (error) {
                                                                            console.log(error);
                                                                        }
                                                                    }}
                                                                    okText="Có"
                                                                    cancelText="Không"
                                                                >
                                                                    <Button size='large' danger >Trả hàng</Button>
                                                                </Popconfirm>
                                                            )}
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
            </div >
        </main >
    )
}

export default OrderDetail
