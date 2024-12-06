import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import ConfigTableAdmin from '@/js/components/Admin/ConfigTableAdmin';
import { Input } from 'antd';
import { Button, Form, notification, Select, Table } from 'antd';
import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

function Index() {
    const [form] = Form.useForm();
    const theme = useSelector(state => state.toggleMode.theme);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingRow, setEditingRow] = useState(null);
    const [api, contextHolder] = notification.useNotification({ maxCount: 1 });
    const [search, setSearch] = useState({
        order_code: '',
        status: '',
        payment_method: ''
    });

    const OrderTable = React.memo(({ orders, loading, handleEdit, editingRow, form, handleSave }) => {
        const columns = useMemo(() => [
            {
                title: 'Mã đơn hàng',
                dataIndex: 'order_code',
                align: 'center',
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
                title: 'Trạng thái',
                dataIndex: 'status',
                align: 'center',
                width: 150,
                render: (status, record) => (
                    editingRow && editingRow.id === record.id ? (
                        <ConfigFormAdmin>
                            <Form form={form} name='form'>
                                <Form.Item name="status" style={{ margin: 0 }}>
                                    <Select>
                                        <Select.Option value="donhangdadat">Đơn hàng đã đặt</Select.Option>
                                        <Select.Option value="daxacnhanthongtintt">Đã xác nhận thông tin thanh toán</Select.Option>
                                        <Select.Option value="danggiaohang">Đang giao hàng</Select.Option>
                                        <Select.Option value="dagiaohang">Đã giao hàng</Select.Option>
                                        <Select.Option value="danhan">Đã nhận</Select.Option>
                                        <Select.Option value="danhgia">Đang đánh giá</Select.Option>
                                        <Select.Option value="dahuy">Đã hủy</Select.Option>
                                        <Select.Option value="dangtrahang">Đang trả hàng</Select.Option>
                                        <Select.Option value="trahangthanhcong">Trả hàng thành công</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Form>
                        </ConfigFormAdmin>
                    ) : (
                        <span className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status === 'dahuy' ? 'alert-danger' : status === 'danggiaohang' ? 'alert-warning' : 'alert-success'} border-0 text-capitalize fs-12`}>
                            {status === 'dahuy' ? 'Đã hủy' :
                                status === 'donhangdadat' ? 'Đơn hàng đã đặt' :
                                    status === 'daxacnhanthongtintt' ? 'Đã xác nhận thông tin thanh toán' :
                                        status === 'danggiaohang' ? 'Đang giao hàng' :
                                            status === 'dagiaohang' ? 'Đã giao hàng' :
                                                status === 'danhan' ? 'Đã nhận' :
                                                    status === 'danhgia' ? 'Đang đánh giá' :
                                                        status === 'dangtrahang' ? 'Đang trả hàng' :
                                                            status === 'trahangthanhcong' ? 'Trả hàng thành công' :
                                                                'Trạng thái không xác định'}
                        </span>
                    )
                ),
            },
            {
                title: 'Hành động',
                fixed: 'right',
                align: 'center',
                render: (_, record) => (
                    <div className="d-flex flex-nowrap justify-content-center">
                        {editingRow && editingRow.id === record.id ? (
                            <>
                                <Button onClick={handleSave} className="btn btn-success py-4 px-5 btn-xs fs-13px me-2">
                                    <i className="fa-solid fa-check me-2"></i> Lưu
                                </Button>
                                <Button onClick={() => handleEdit(undefined)} className="btn btn-danger py-4 px-5 btn-xs fs-13px">
                                    <i className="fa-solid fa-times me-2"></i> Hủy
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => handleEdit(record)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                                <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
                            </Button>
                        )}
                    </div>
                ),
            }
        ], [editingRow, form, handleEdit, handleSave]);

        const expandedRowRender = (record) => {
            const orderItemsColumns = [
                {
                    title: 'Tên',
                    dataIndex: ['product', 'name'],
                    align: 'center',
                },
                {
                    title: 'Hình ảnh',
                    dataIndex: ['product', 'image'],
                    align: 'center',
                    render: (image) => (
                        <img src={`/storage/${image}`} alt="Sản phẩm" style={{ width: 50, height: 50 }} />
                    ),
                },
                {
                    title: 'Màu',
                    dataIndex: 'color',
                    align: 'center',
                    render: (color) => color.charAt(0).toUpperCase() + color.slice(1)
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
                <Table
                    columns={orderItemsColumns}
                    dataSource={record.order_items}
                    pagination={false}
                    rowKey="id"
                />
            );
        };

        return (
            <ConfigTableAdmin>
                <Table
                    className={theme === 'dark' ? 'custom-table-dark' : ''}
                    dataSource={orders}
                    loading={loading}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                    scroll={{ x: 'max-content' }}
                    expandable={{
                        expandedRowRender,
                        rowExpandable: (record) => record.order_items && record.order_items.length > 0,
                    }}
                />
            </ConfigTableAdmin>
        );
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
            fetchOrders(); // Gọi fetchOrders sau 300ms
        }, 300);

        return () => {
            clearTimeout(handler); // Dọn dẹp timer khi component unmount hoặc khi search thay đổi
        };
    }, [search]);

    const handleEdit = (record) => {
        setEditingRow(record);
        if (record) form.setFieldsValue({ status: record.status });
    };

    const handleSave = async () => {
        try {
            const values = await form.validateFields();
            const { statusText } = await axios.post(`/api/orders/${editingRow.id}/update-status`, values);
            if (statusText === 'OK') {
                fetchOrders();
                api.success({
                    message: 'Cập nhật thành công!',
                    description: 'Trạng thái đơn hàng đã được cập nhật.',
                });
            }
            setEditingRow(null);
        } catch (error) {
            api.error({
                message: 'Cập nhật thất bại!',
                description: 'Đã xảy ra lỗi khi cập nhật trạng thái đơn hàng.',
            });
        }
    };

    return (
        <>
            {contextHolder}
            <style>
                {`
                    .ant-pagination-item-link {
                        color: ${theme === 'dark' ? 'white' : 'black'} !important;
                    }
                `}
            </style>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Danh sách đơn hàng</h2>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-between">
                    <ConfigFormAdmin>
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
                                    { value: 'cod', label: 'Khi giao hàng' },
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
                                    { value: 'danhgia', label: 'Đang đánh giá' },
                                    { value: 'dahuy', label: 'Đã hủy' },
                                    { value: 'dangtrahang', label: 'Đang trả hàng' },
                                    { value: 'trahangthanhcong', label: 'Trả hàng thành công' },
                                ]}
                            />
                        </div>
                    </ConfigFormAdmin>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <OrderTable
                        orders={orders}
                        loading={loading}
                        handleEdit={handleEdit}
                        editingRow={editingRow}
                        form={form}
                        handleSave={handleSave}
                    />
                </div>
            </div>
        </>
    );
}

export default Index;