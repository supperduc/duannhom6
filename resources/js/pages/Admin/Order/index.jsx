import { setNotification } from '@/js/redux/notification';
import { Button, Form, Input, Select, Table } from 'antd';
import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

function Index() {
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingCell, setEditingCell] = useState(null);
    const [search, setSearch] = useState({
        order_code: '',
        status: '',
        payment_method: ''
    });

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`/api/orders?order_code=${search.order_code}&payment_method=${search.payment_method}&status=${search.status}`);
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchOrders();
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    const handleEdit = (record, columnKey) => {
        setEditingCell(record ? { record, columnKey } : null);
        if (record) form.setFieldsValue({ status: record.status });
    };

    const handleSave = async (id, values) => {
        try {
            const { statusText } = await axios.post(`/api/orders/${id}/update-status`, values);
            if (statusText === 'OK') {
                fetchOrders();
                dispatch(setNotification({
                    type: 'success',
                    message: 'Cập nhật thành công!',
                    description: 'Trạng thái đơn hàng đã được cập nhật.',
                }));
            }
            setEditingCell(null);
        } catch (error) {
            dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: 'Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại.',
            }));
        }
    };

    const columns = useMemo(() => [
        {
            title: 'Mã đơn hàng',
            dataIndex: 'order_code',
            align: 'center',
            fixed: 'left'
        },
        {
            title: 'Tên',
            dataIndex: ['address', 'recipient_name'],
            align: 'center',
        },
        {
            title: 'Điện thoại',
            dataIndex: ['address', 'phone_number'],
            align: 'center',
        },
        {
            title: 'Địa chỉ',
            dataIndex: ['address', 'street_address'],
            align: 'center',
        },
        {
            title: 'Giá đơn hàng',
            dataIndex: 'order_price',
            align: 'center',
            render: (price) => `${Number(price).toLocaleString()} đ`
        },
        {
            title: 'Phương thức thanh toán',
            dataIndex: 'payment_method',
            align: 'center',
            render: (value) => value === 'cod' ? 'Khi giao hàng' : 'VNPAY'
        },
        {
            title: 'Ghi chú',
            dataIndex: 'note',
            align: 'center',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            align: 'center',
            fixed: 'right',
            width: 150,
            render: (status, record) => (
                editingCell && editingCell.record.id === record.id && editingCell.columnKey === 'status' ? (
                    <Form form={form} name='form'>
                        <Form.Item name="status" style={{ margin: 0 }}>
                            <Select onChange={(value) => handleSave(record.id, { status: value })} onBlur={() => setEditingCell(null)}>
                                <Select.Option value="donhangdadat">Đơn hàng đã đặt</Select.Option>
                                <Select.Option value="daxacnhanthongtintt">Đã xác nhận thông tin thanh toán</Select.Option>
                                <Select.Option value="danggiaohang">Đang giao hàng</Select.Option>
                                <Select.Option value="dagiaohang">Đã giao hàng</Select.Option>
                                <Select.Option value="danhan">Đã nhận</Select.Option>
                                <Select.Option value="dahuy">Đã hủy</Select.Option>
                                <Select.Option value="dangtrahang">Đang trả hàng</Select.Option>
                                <Select.Option value="trahangthanhcong">Trả hàng thành công</Select.Option>
                            </Select>
                        </Form.Item>
                    </Form >
                ) : (
                    <span
                        onClick={() => handleEdit(record, 'status')}
                        className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status === 'dahuy' ? 'alert-danger' : status === 'danggiaohang' ? 'alert-warning' : 'alert-success'} border-0 text-capitalize fs-12`}
                    >
                        {status === 'dahuy' ? 'Đã hủy' :
                            status === 'donhangdadat' ? 'Đơn hàng đã đặt' :
                                status === 'daxacnhanthongtintt' ? 'Đã xác nhận thông tin thanh toán' :
                                    status === 'danggiaohang' ? 'Đang giao hàng' :
                                        status === 'dagiaohang' ? 'Đã giao hàng' :
                                            status === 'danhan' ? 'Đã nhận' :
                                                status === 'dangtrahang' ? 'Đang trả hàng' :
                                                    status === 'trahangthanhcong' ? 'Trả hàng thành công' :
                                                        'Trạng thái không xác định'}
                    </span>
                )
            ),
        },
    ], [editingCell, form]);

    const expandedRowRender = (record) => {
        const expandedColumns = [
            {
                title: 'Tên',
                dataIndex: ['product', 'name'],
                align: 'center',
            },
            {
                title: 'Hình ảnh',
                dataIndex: ['product', 'image'],
                align: 'center',
                render: (image) => {
                    if (image) {
                        return <img src={`/storage/${image[0]}`} alt="Sản phẩm" style={{ width: 50, height: 50 }} />
                    } else return ''
                },
            },
            {
                title: 'Màu',
                dataIndex: 'color',
                align: 'center',
                render: (color) => (
                    <span style={{
                        border: '1px solid black',
                        width: '50px',
                        display: 'inline-block',
                        height: '15px',
                        background: `#${color}`
                    }}></span>
                )
            },
            {
                title: 'Kích thước',
                dataIndex: 'size',
                align: 'center',
            },
            {
                title: 'Số lượng',
                dataIndex: 'quantity',
                align: 'center',
            },
            {
                title: 'Giá',
                dataIndex: 'price',
                align: 'center',
                render: (price) => `${Number(price).toLocaleString()} đ`
            },
            {
                title: 'Tổng giá',
                dataIndex: 'total_price',
                align: 'center',
                render: (totalPrice) => `${Number(totalPrice).toLocaleString()} đ`
            },
        ];

        return (
            <div style={{ overflowX: 'auto' }}>
                <Table
                    columns={expandedColumns}
                    dataSource={record.order_items}
                    pagination={false}
                    scroll={{ x: 'max-content' }} // Thêm scroll ngang cho bảng mở rộng
                />
            </div>
        )
    };

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Danh sách đơn hàng</h2>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-between">
                    <Input size="large" className='w-30' onChange={(event) => {
                        setSearch({ ...search, order_code: event.target.value });
                    }} placeholder="Tìm kiếm theo mã đơn hàng" />
                    <div className='w-50 d-flex justify-content-end gap-5'>
                        <Select
                            onChange={(value) => {
                                setSearch({ ...search, payment_method: value });
                            }}
                            style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                { value: '', label: 'Tất cả phương thức' },
                                { value: 'cod', label: 'Khi nhận hàng' },
                                { value: 'vnpay', label: 'VNPAY' },
                            ]} />
                        <Select
                            onChange={(value) => {
                                setSearch({ ...search, status: value });
                            }}
                            style={{ width: '40%' }}
                            defaultValue={''}
                            size='large'
                            options={[
                                { value: '', label: 'Tất cả trạng thái' },
                                { value: 'donhangdadat', label: 'Đơn hàng đã đặt' },
                                { value: 'daxacnhanthongtintt', label: 'Đã xác nhận thông tin thanh toán' },
                                { value: 'danggiaohang', label: 'Đang giao hàng' },
                                { value: 'dagiaohang', label: 'Đã giao hàng' },
                                { value: 'danhan', label: 'Đã nhận' },
                                { value: 'dahuy', label: 'Đã hủy' },
                                { value: 'dangtrahang', label: 'Đang trả hàng' },
                                { value: 'trahangthanhcong', label: 'Trả hàng thành công' },
                            ]}
                        />
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <Table
                        bordered
                        dataSource={orders}
                        loading={loading}
                        columns={columns}
                        rowKey="id"
                        pagination={{ pageSize: 5, showSizeChanger: false }}
                        scroll={{ x: 'max-content' }}
                        rowClassName="editable-row"
                        expandable={{
                            expandedRowRender,
                            rowExpandable: (record) => record.order_items && record.order_items.length > 0,
                        }}
                        components={{
                            body: {
                                cell: ({ title, editable, children, ...restProps }) => {
                                    return (
                                        <td {...restProps}>
                                            {editable ? children : <span>{children}</span>}
                                        </td>
                                    );
                                },
                            },
                        }}
                        shouldCellUpdate={(prev, next) => {
                            return prev.editingCell !== next.editingCell;
                        }}
                    />
                </div>
            </div>
        </>
    );
}

export default Index;