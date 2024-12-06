import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import ConfigTableAdmin from '@/js/components/Admin/ConfigTableAdmin';
import { DollarOutlined, PercentageOutlined } from '@ant-design/icons';
import { InputNumber } from 'antd';
import { Button, Col, DatePicker, Form, Input, Modal, Popconfirm, Row, Select, Switch, Table } from 'antd';
import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

function ListVoucher() {
    const theme = useSelector(state => state.toggleMode.theme)
    const token = useSelector(state => state.user.accessToken)
    const [form] = Form.useForm();
    const [isEdit, setIsEdit] = useState(undefined);
    const [confirmLoading, setConfimrLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [users, setUsers] = useState([]);
    const [vouchers, setVouchers] = useState([]);
    const [selectedType, setSelectedType] = useState('');
    const [search, setSearch] = useState({
        discount_code: '',
        user_ids: '',
        product_ids: '',
        status: ''
    });

    const fetchUsers = async () => {
        try {
            let { data } = await axios.get(`/api/users`, {
                headers: {
                    Authorization: `Bearer ${token.split('|')[1]}`
                }
            });
            setUsers(data);
        } catch (error) {
            console.log(error);
        }
    }

    const buildQueryString = (params) => {
        const query = Object.keys(params)
            .filter(key => params[key]) // Chỉ lấy các tham số có giá trị
            .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
            .join('&');
        return query ? `?${query}` : '';
    };

    const fetchVoucher = async (search) => {
        try {
            const queryString = buildQueryString(search);
            let { data } = await axios.get(`/api/vouchers${queryString}`);
            setVouchers(data);
            setLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [])

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchVoucher(search);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    const columns = [
        {
            title: 'Discount Code',
            dataIndex: 'discount_code',
            key: 'discount_code',
            align: 'center',
            fixed: 'left'
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            align: 'center',
            render: (type) => {
                if (!type) return '';
                return type.charAt(0).toUpperCase() + type.slice(1);
            },
        },
        {
            title: 'Value',
            dataIndex: 'value',
            key: 'value',
            align: 'center',
            render: (value, record) => {
                if (record.type === 'percent') {
                    return `${value} %`; // Thêm % nếu type là percent
                } else if (record.type === 'fixed') {
                    return `₫ ${Number(value).toLocaleString()}`; // Thêm đ nếu type là fixed
                }
                return value; // Trả về giá trị gốc nếu không thuộc hai loại trên
            },
        },
        {
            title: 'Fixed',
            dataIndex: 'fixed',
            key: 'fixed',
            align: 'center',
            render: (value) => `₫ ${Number(value).toLocaleString()}`
        },
        {
            title: 'Condition',
            dataIndex: 'condition',
            key: 'condition',
            align: 'center',
            render: (value) => `₫ ${Number(value).toLocaleString()}`
        },
        {
            title: 'Start Date',
            dataIndex: 'start_date',
            key: 'start_date',
            align: 'center',
        },
        {
            title: 'End Date',
            dataIndex: 'end_date',
            key: 'end_date',
            align: 'center',
        },
        {
            title: 'Limit',
            dataIndex: 'limit',
            key: 'limit',
            align: 'center',
        },
        {
            title: 'Users Own',
            dataIndex: 'user_ids',
            key: 'user_ids',
            align: 'center',
            render: (ids) => {
                if (!ids) return ''; // Nếu không có dữ liệu
                const userNames = users.filter(user => ids.includes(user.id)).map(user => user.name); // Tìm tên người dùng
                return userNames.join(', '); // Ghép tên lại thành chuỗi
            }
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            align: 'center',
            render: (status) => (
                <span className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status === 'active' ? 'alert-success' : 'alert-danger'} border-0 text-capitalize fs-12`}>
                    {status}
                </span>
            ),
        },
        {
            title: 'Action',
            fixed: 'right',
            render: (_, record) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a role="button" onClick={async () => {
                        form.setFieldsValue({
                            ...record,
                            date: [dayjs(record.start_date), dayjs(record.end_date)],
                        })
                        setSelectedType(record.type)
                        setIsEdit(record.id);
                        setOpen(true);
                    }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                        <i className="fa-solid fa-pen me-2"></i> Edit
                    </a>
                    <Popconfirm
                        title="Delete the voucher"
                        description="Are you sure to delete this voucher?"
                        onConfirm={async () => {
                            try {
                                let { statusText } = await axios.delete(`/api/vouchers/delete/${record.id}`);
                                if (statusText === 'OK') fetchVoucher(search)
                            } catch (error) {
                                console.log(error);
                            }
                        }}
                        okText="Yes"
                        cancelText="No"
                    >
                        <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                            <i className="fa-solid fa-trash me-2"></i> Delete
                        </button>
                    </Popconfirm>
                </div >
            ),
        },
    ];

    const onFinish = async (values) => {
        setConfimrLoading(true);

        const { date, ...formData } = values

        if (selectedType === 'fixed') {
            formData.fixed = formData.value
        }

        try {
            let { statusText } = isEdit
                ? await axios.post(`/api/vouchers/update/${isEdit}`,
                    { ...formData, start_date: date[0].format('YYYY-MM-DD'), end_date: date[1].format('YYYY-MM-DD') })
                : await axios.post('/api/vouchers/add',
                    { ...formData, start_date: date[0].format('YYYY-MM-DD'), end_date: date[1].format('YYYY-MM-DD') });
            if (statusText === 'OK') {
                fetchVoucher(search);
                setIsEdit(undefined)
                setOpen(false);
                setConfimrLoading(false);
                form.resetFields();
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <style>
                {`
                    .ant-pagination-item-link {
                        color: ${theme === 'dark' ? 'white' : 'black'} !important; /* Thay đổi màu sắc của mũi tên */
                    }
                `}
            </style>
            <ConfigFormAdmin>
                <Modal
                    forceRender
                    title={`${isEdit ? 'Edit' : 'Add'} Voucher`}
                    open={open}
                    onCancel={() => {
                        setIsEdit(undefined)
                        setOpen(false)
                        form.resetFields();
                    }}
                    footer=""
                >
                    <Form
                        name='form'
                        form={form}
                        layout='vertical'
                        onFinish={onFinish}
                    >

                        <Form.Item
                            name='user_ids'
                            label='Users'
                            rules={[
                                { required: true, message: 'Please select users' }
                            ]}
                        >
                            <Select
                                showSearch
                                allowClear
                                mode='multiple'
                                optionFilterProp='label'
                                placeholder="Select users"
                                options={users.map(user => ({
                                    value: user.id,
                                    label: user.name
                                }))}
                                size='large'
                            />
                        </Form.Item>
                        <Row gutter={[24, 24]}>
                            <Col md={12}>
                                <Form.Item
                                    name='type'
                                    label='Type'
                                    rules={[
                                        { required: true, message: 'Please select type' }
                                    ]}
                                >
                                    <Select
                                        placeholder="Select a type"
                                        options={[
                                            { value: 'percent', label: 'Percent' },
                                            { value: 'fixed', label: 'Fixed' }
                                        ]}
                                        size='large'
                                        onChange={(value) => setSelectedType(value)}
                                    />
                                </Form.Item>
                            </Col>
                            <Col md={12}>
                                <Form.Item
                                    name='value'
                                    label='Value'
                                    rules={[
                                        { required: true, message: 'Please input value' }
                                    ]}
                                >
                                    <InputNumber
                                        size='large'
                                        className='w-100'
                                        min={selectedType === 'percent' ? 1 : 10000}
                                        max={selectedType === 'percent' ? 100 : null}
                                        disabled={!selectedType}
                                        suffix={selectedType === 'percent' ? <PercentageOutlined /> : <DollarOutlined />}
                                        onKeyDown={(event) => {
                                            // Chặn không cho nhập ký tự không phải số, nhưng cho phép phím Backspace, Ctrl, Shift, Alt, và các phím điều khiển khác
                                            if (!/[0-9]/.test(event.key) && !event.ctrlKey && !event.shiftKey && !event.altKey && event.key !== 'Backspace') {
                                                event.preventDefault();
                                            }
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col md={12}>
                                <Form.Item
                                    name='date'
                                    label='Date'
                                    rules={[
                                        { required: true, message: 'Please pick date range' }
                                    ]}
                                >
                                    <DatePicker.RangePicker size='large' className='w-100' />
                                </Form.Item>
                            </Col>
                            <Col md={12}>
                                <Form.Item
                                    name='limit'
                                    label='Limit'
                                    rules={[
                                        { required: true, message: 'Please input limit' }
                                    ]}
                                >
                                    <Input size='large' min={1} className='w-100'
                                        onKeyDown={(event) => {
                                            // Chặn không cho nhập ký tự không phải số, nhưng cho phép phím Backspace, Ctrl, Shift, Alt, và các phím điều khiển khác
                                            if (!/[0-9]/.test(event.key) && !event.ctrlKey && !event.shiftKey && !event.altKey && event.key !== 'Backspace') {
                                                event.preventDefault();
                                            }
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col md={selectedType !== 'percent' ? 12 : 8}>
                                <Form.Item
                                    name='status'
                                    label='Status'
                                    rules={[
                                        { required: true, message: 'Please select status' }
                                    ]}
                                >
                                    <Select
                                        placeholder="Select a status"
                                        options={[
                                            { value: 'active', label: <span>Active</span> },
                                            { value: 'deactive', label: <span>Deactive</span> }
                                        ]}
                                        size='large'
                                    />
                                </Form.Item>

                            </Col>
                            {selectedType !== 'percent' ? '' : (
                                <Col md={8}>
                                    <Form.Item
                                        name='fixed'
                                        label='Fixed Value'
                                        rules={[
                                            { required: true, message: 'Please input fixed value' }
                                        ]}
                                    >
                                        <Input size='large' className='w-100'
                                            onKeyDown={(event) => {
                                                // Chặn không cho nhập ký tự không phải số, nhưng cho phép phím Backspace, Ctrl, Shift, Alt, và các phím điều khiển khác
                                                if (!/[0-9]/.test(event.key) && !event.ctrlKey && !event.shiftKey && !event.altKey && event.key !== 'Backspace') {
                                                    event.preventDefault();
                                                }
                                            }}
                                        />
                                    </Form.Item>
                                </Col>
                            )}
                            <Col md={selectedType !== 'percent' ? 12 : 8}>
                                <Form.Item
                                    name='condition'
                                    label='Condition'
                                    rules={[
                                        { required: true, message: 'Please input condition' }
                                    ]}
                                >
                                    <Input size='large'
                                        onKeyDown={(event) => {
                                            // Chặn không cho nhập ký tự không phải số, nhưng cho phép phím Backspace, Ctrl, Shift, Alt, và các phím điều khiển khác
                                            if (!/[0-9]/.test(event.key) && !event.ctrlKey && !event.shiftKey && !event.altKey && event.key !== 'Backspace') {
                                                event.preventDefault();
                                            }
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <div className="d-flex align-items-center justify-content-between">
                            <Form.Item
                                name='is_special'
                                label='Is Special'
                                layout='horizontal'
                                valuePropName="checked"
                                style={{ marginBottom: 0 }}
                            >
                                <Switch />
                            </Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={confirmLoading}
                                style={{ marginLeft: '10px' }}
                            >
                                Submit
                            </Button>
                        </div>
                    </Form>
                </Modal>
            </ConfigFormAdmin >
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Voucher</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button size="large" style={{ background: '#4e7661', border: 'none', color: 'white' }} onClick={() => setOpen(true)}>
                        Create new
                    </Button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-between">
                    <ConfigFormAdmin>
                        <Input size="large" className='w-30' onChange={(event) => {
                            setSearch({ ...search, discount_code: event.target.value })
                        }} placeholder="Search by keyword" />
                        <div className='w-60 d-flex justify-content-end gap-5'>
                            <Select
                                placeholder={'Select a user'}
                                showSearch
                                mode='multiple'
                                optionFilterProp='label'
                                onChange={(value) => {
                                    setSearch({ ...search, user_ids: value.join(',') })
                                }}
                                allowClear
                                style={{ width: '40%' }} size='large' options={users.map(user => ({
                                    value: user.id, // Set the value to user ID
                                    label: user.name // Set the label to user name
                                }))
                                } />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, status: value })
                                }}
                                style={{ width: '20%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Status' },
                                    { value: 'active', label: 'Active' },
                                    { value: 'deactive', label: 'Deactive' },
                                ]} />
                        </div>
                    </ConfigFormAdmin>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <ConfigTableAdmin>
                        <Table
                            className={theme === 'dark' ? 'custom-table-dark' : ''}
                            dataSource={vouchers}
                            loading={loading}
                            columns={columns}
                            rowKey="id"
                            pagination={{
                                pageSize: 5,
                            }}
                            scroll={{
                                x: 'max-content',
                            }}
                        />
                    </ConfigTableAdmin>
                </div>
            </div>
        </>
    );
}

export default ListVoucher;