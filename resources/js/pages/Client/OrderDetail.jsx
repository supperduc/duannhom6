import { setNotification } from '@/js/redux/notification'
import { FrownOutlined, LoadingOutlined, MehOutlined, SmileOutlined } from '@ant-design/icons'
import { Button, Col, Form, Input, Modal, Popconfirm, Rate, Row, Select, Skeleton, Spin } from 'antd'
import axios from 'axios'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const customIcons = {
    1: <FrownOutlined />,
    2: <FrownOutlined />,
    3: <MehOutlined />,
    4: <SmileOutlined />,
    5: <SmileOutlined />,
};

function OrderDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const token = useSelector(state => state.user.accessToken);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true)
    const [open, setOpen] = useState(false);
    const [orderDetail, setOrderDetail] = useState({})
    const [note, setNote] = useState('');
    const [isOverThreeDays, setIsOverThreeDays] = useState(false);
    const [isProductSelected, setIsProductSelected] = useState(false);
    const [spinning, setSpinning] = useState(false);

    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const dayIndex = dayjs(orderDetail?.created_at).day();

    const fetchOrder = async () => {
        try {
            let { data } = await axios.get(`/api/orders/${id}`)
            setOrderDetail(data)
            const updatedDate = dayjs(data.updated_at);
            const today = dayjs();
            setIsOverThreeDays(today.diff(updatedDate, 'day') > 3);
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
            setSpinning(false)
        }
    }

    useEffect(() => {
        fetchOrder()
    }, [id])

    return loading ? (<Skeleton active />) : (
        <>
            <Spin
                spinning={spinning}
                fullscreen
                indicator={
                    <LoadingOutlined
                        style={{
                            fontSize: 48,
                        }}
                        spin
                    />
                }
            />
            <Modal
                title="Gửi phản hồi"
                open={open}
                onCancel={() => {
                    setOpen(false);
                    setIsProductSelected(false);
                    form.resetFields();
                }}
                onOk={() => form.submit()}
            >
                <Form form={form} layout='vertical' onFinish={async (values) => {
                    const { order_id, ...rest } = values;
                    try {
                        const { statusText } = await axios.post(`/api/reviews/order_item/${order_id}`, rest, {
                            headers: {
                                Authorization: `Bearer ${token.split('|')[1]}`
                            }
                        });
                        if (statusText === 'Created') {
                            dispatch(setNotification({
                                type: 'success',
                                message: 'Thành công',
                                description: 'Phản hồi của bạn đã được gửi thành công!'
                            }));
                            setSpinning(true);
                            fetchOrder()
                            setOpen(false); // Đóng modal sau khi gửi thành công
                            form.resetFields(); // Reset form
                            setIsProductSelected(false); // Reset trạng thái sản phẩm được chọn
                        }
                    } catch (error) {
                        // Hiển thị thông báo lỗi
                        dispatch(setNotification({
                            type: 'error',
                            message: 'Lỗi',
                            description: 'Đã xảy ra lỗi khi gửi phản hồi. Vui lòng thử lại sau.'
                        }));
                    }
                }}>
                    <Row gutter={[24, 24]}>
                        <Col md={12} sm={24}>
                            <Form.Item
                                label="Sản phẩm"
                                name='order_id'
                                rules={[{ required: true, message: 'Vui lòng chọn sản phẩm!' }]} // Thêm rule required
                            >
                                <Select
                                    placeholder="Chọn một sản phẩm"
                                    style={{ width: '100%', marginBottom: '16px' }}
                                    options={[...orderDetail?.order_items.filter(item => item.is_reviews === 0).map(item => ({
                                        value: item.id,
                                        label: item.product.name
                                    }))]}
                                    onChange={(value) => {
                                        setIsProductSelected(!!value); // Cập nhật trạng thái khi có sản phẩm được chọn
                                    }}
                                >
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col md={12} sm={24}>
                            <Form.Item
                                label="Đánh giá"
                                name="star"
                                rules={[{ required: true, message: 'Vui lòng đánh giá sản phẩm!' }]} // Thêm rule required
                            >
                                <Rate
                                    character={({ index = 0 }) => customIcons[index + 1]}
                                    disabled={!isProductSelected} // Disable nếu không có sản phẩm được chọn
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="Nội dung"
                        name="content"
                        rules={[{ required: true, message: 'Vui lòng nhập phản hồi của bạn!' }]} // Thêm rule required
                    >
                        <Input.TextArea
                            rows={4}
                            placeholder="Nhập phản hồi của bạn"
                            style={{ marginBottom: '16px', resize: 'none' }}
                            disabled={!isProductSelected} // Disable nếu không có sản phẩm được chọn
                        />
                    </Form.Item>
                </Form>
            </Modal>
            <main id="content" className="bg-body-tertiary-01 d-flex flex-column main-content">
                <div className="dashboard-page-content">
                    <div className="row mb-9 align-items-center justify-content-between">
                        <div className="col-sm-6 mb-8 mb-sm-0">
                            <h2 className="fs-4 mb-0">Chi tiết đơn hàng</h2>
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
                                                try {
                                                    const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'daxacnhanthongtintt' });
                                                    if (statusText === 'OK') {
                                                        fetchOrder();
                                                    }
                                                } catch (error) {
                                                    dispatch(setNotification({
                                                        type: 'error',
                                                        message: 'Lỗi',
                                                        description: error.response.data.error || 'Lỗi khi xác nhận đơn hàng.'
                                                    }));
                                                }
                                            }}
                                            okText="Có"
                                            cancelText="Không"
                                        >
                                            <Button size='large' type='primary'>Xác nhận thông tin</Button>
                                        </Popconfirm>
                                    ) : ''}
                                    {orderDetail?.status === 'dagiaohang' ? (
                                        <Popconfirm
                                            title={
                                                <p>Bạn có chắc chắn rằng đã nhận đơn hàng chưa?</p>
                                            }
                                            onConfirm={async () => {
                                                try {
                                                    const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'danhan' });
                                                    if (statusText === 'OK') {
                                                        fetchOrder();
                                                    }
                                                } catch (error) {
                                                    dispatch(setNotification({
                                                        type: 'error',
                                                        message: 'Lỗi',
                                                        description: error.response.data.error || 'Lỗi khi nhận đơn hàng.'
                                                    }));
                                                }
                                            }}
                                            okText="Có"
                                            cancelText="Không"
                                        >
                                            <Button size='large' type='primary'>Xác nhận đã lấy đơn hàng</Button>
                                        </Popconfirm>
                                    ) : ''}
                                    {orderDetail?.status === 'danhan' && orderDetail?.order_items.filter(item => item.is_reviews === 0).length > 0 ? (
                                        <Button size='large' onClick={() => setOpen(true)}>Đánh giá</Button>
                                    ) : ''}
                                    {orderDetail?.status !== 'danhan' || isOverThreeDays ? '' : (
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
                                                    dispatch(setNotification({
                                                        type: 'error',
                                                        message: 'Lỗi',
                                                        description: 'Vui lòng nhập ghi chú trước khi trả đơn hàng.'
                                                    })); // Hiển thị thông báo lỗi
                                                    return; // Ngăn không cho thực hiện hành động hủy
                                                }
                                                try {
                                                    const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dangtrahang', note });
                                                    if (statusText === 'OK') {
                                                        fetchOrder();
                                                        setNote(''); // Reset ghi chú sau khi hủy
                                                    }
                                                } catch (error) {
                                                    dispatch(setNotification({
                                                        type: 'error',
                                                        message: 'Lỗi',
                                                        description: error.response.data.error || 'Lỗi khi trả đơn hàng.'
                                                    }));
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
                                                    ) : orderDetail?.status === 'danggiaohang' ? ( // Thêm trạng thái danggiaohang
                                                        <span className="badge rounded-pill alert alert-warning text-warning fs-12px px-4 py-2">Đang giao hàng</span>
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
                                                            {orderDetail?.shipping !== 0 ? (
                                                                <div className="d-flex w-100">
                                                                    <span className="d-inline-block w-50">Phí vận chuyển:</span>
                                                                    <span className="d-inline-block w-50 text-end fw-normal">{orderDetail?.shipping.toLocaleString()} đ</span>
                                                                </div>
                                                            ) : ''}
                                                            {orderDetail?.discount !== 0 ? (
                                                                <div className="d-flex w-100">
                                                                    <span className="d-inline-block w-50">Giảm giá từ voucher:</span>
                                                                    <span className="d-inline-block w-50 text-end fw-normal">- {orderDetail?.discount.toLocaleString()} đ</span>
                                                                </div>
                                                            ) : ''}
                                                            <div className="d-flex w-100 mb-5">
                                                                <span className="d-inline-block w-50">Tổng cộng:</span>
                                                                <span className="d-inline-block w-50 text-end fs-5 fw-semibold">{(Number(orderDetail.order_price) + orderDetail?.shipping - orderDetail?.discount).toLocaleString()} đ</span>
                                                            </div>
                                                            <div className='d-flex justify-content-end'>
                                                                {orderDetail?.status === 'donhangdadat' ? (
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
                                                                                dispatch(setNotification({
                                                                                    type: 'error',
                                                                                    message: 'Lỗi',
                                                                                    description: 'Vui lòng nhập ghi chú trước khi hủy đơn hàng.'
                                                                                })); // Hiển thị thông báo lỗi
                                                                                return; // Ngăn không cho thực hiện hành động hủy
                                                                            }
                                                                            try {
                                                                                const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dahuy', note });
                                                                                if (statusText === 'OK') {
                                                                                    fetchOrder();
                                                                                    setNote(''); // Reset ghi chú sau khi hủy
                                                                                }
                                                                            } catch (error) {
                                                                                dispatch(setNotification({
                                                                                    type: 'error',
                                                                                    message: 'Lỗi',
                                                                                    description: error.response.data.error || 'Lỗi khi hủy đơn hàng.'
                                                                                }));
                                                                            }
                                                                        }}
                                                                        okText="Có"
                                                                        cancelText="Không"
                                                                    >
                                                                        <Button size='large' danger >Hủy đơn</Button>
                                                                    </Popconfirm>
                                                                ) : ''}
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
                                                                                dispatch(setNotification({
                                                                                    type: 'error',
                                                                                    message: 'Lỗi',
                                                                                    description: 'Vui lòng nhập ghi chú trước khi trả đơn hàng.'
                                                                                })); // Hiển thị thông báo lỗi
                                                                                return; // Ngăn không cho thực hiện hành động hủy
                                                                            }
                                                                            try {
                                                                                const { statusText } = await axios.post(`/api/orders/${id}/updatehuytrahang`, { status: 'dangtrahang', note });
                                                                                if (statusText === 'OK') {
                                                                                    fetchOrder();
                                                                                    setNote(''); // Reset ghi chú sau khi hủy
                                                                                }
                                                                            } catch (error) {
                                                                                dispatch(setNotification({
                                                                                    type: 'error',
                                                                                    message: 'Lỗi',
                                                                                    description: error.response.data.error || 'Lỗi khi trả đơn hàng.'
                                                                                }));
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
        </>
    )
}

export default OrderDetail
