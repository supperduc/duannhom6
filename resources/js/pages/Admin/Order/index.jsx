import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import ConfigTableAdmin from '@/js/components/Admin/ConfigTableAdmin';
import { Button, Form, notification, Select, Table } from 'antd';
import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

function Index() {
    const [form] = Form.useForm();
    const theme = useSelector(state => state.toggleMode.theme);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingRow, setEditingRow] = useState(null);
    const [api, contextHolder] = notification.useNotification({ maxCount: 1 });

    const OrderTable = React.memo(({ orders, loading, handleEdit, editingRow, form, handleSave }) => {
        const columns = useMemo(() => [
            {
                title: 'Order Code',
                dataIndex: 'order_code',
                align: 'center',
            },
            {
                title: 'Status',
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
                title: 'Payment Method',
                dataIndex: 'payment_method',
                align: 'center',
            },
            {
                title: 'Name',
                dataIndex: ['address', 'recipient_name'],
                align: 'center',
            },
            {
                title: 'Phone',
                dataIndex: ['address', 'phone_number'],
                align: 'center',
            },
            {
                title: 'Address',
                dataIndex: ['address', 'street_address'],
                align: 'center',
            },
            {
                title: 'Order Price',
                dataIndex: 'order_price',
                align: 'center',
                render: (price) => `${Number(price).toLocaleString()} đ`
            },
            {
                title: 'Action',
                fixed: 'right',
                align: 'center',
                render: (_, record) => (
                    <div className="d-flex flex-nowrap justify-content-center">
                        {editingRow && editingRow.id === record.id ? (
                            <>
                                <Button onClick={handleSave} className="btn btn-success py-4 px-5 btn-xs fs - 13px me-2">
                                    <i className="fa-solid fa-check me-2"></i> Save
                                </Button>
                                <Button onClick={() => handleEdit(undefined)} className="btn btn-danger py-4 px-5 btn-xs fs-13px">
                                    <i className="fa-solid fa-times me-2"></i> Cancel
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => handleEdit(record)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                                <i className="fa-solid fa-pen me-2"></i> Edit
                            </Button>
                        )}
                    </div>
                ),
            }
        ], [editingRow, form, handleEdit, handleSave]);

        const expandedRowRender = (record) => {
            const orderItemsColumns = [
                {
                    title: 'Name',
                    dataIndex: ['product', 'name'],
                    align: 'center',
                },
                {
                    title: 'Image',
                    dataIndex: ['product', 'image'],
                    align: 'center',
                    render: (image) => (
                        <img src={`/storage/${image}`} alt="Product" style={{ width: 50, height: 50 }} />
                    ),
                },
                {
                    title: 'Color',
                    dataIndex: 'color',
                    align: 'center',
                    render: (color) => color.charAt(0).toUpperCase() + color.slice(1)
                },
                {
                    title: 'Size',
                    dataIndex: 'size',
                    align: 'center',
                },
                {
                    title: 'Quantity',
                    dataIndex: 'quantity',
                    align: 'center',
                },
                {
                    title: 'Price',
                    dataIndex: 'price',
                    align: 'center',
                    render: (price) => `${Number(price).toLocaleString()} đ`
                },
                {
                    title: 'Total Price',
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
            const { data } = await axios.get(`/api/orders`);
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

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
                    <h2 className="fs-4 mb-0">List Order</h2>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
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