import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import ConfigTableAdmin from '@/js/components/Admin/ConfigTableAdmin';
import { PlusOutlined } from '@ant-design/icons';
import { notification } from 'antd';
import { Button, Col, Form, Image, Input, Modal, Popconfirm, Row, Select, Table, Upload } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const getBase64 = async (img, callback) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result));

    if (typeof (img) != 'string') {
        reader.readAsDataURL(img);
    } else {
        let res = await fetch(`/storage/${img}`)
        let blob = await res.blob()
        reader.readAsDataURL(blob)
    }
}

function dataURLtoFile(dataurl, filename) {
    var arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
}

function index() {
    const [form] = Form.useForm();
    const theme = useSelector(state => state.toggleMode.theme)
    const token = useSelector(state => state.user.accessToken)
    const user = JSON.parse(localStorage.getItem('user'));
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState({
        key: '',
        status: '',
        role: ''
    });
    const [isEdit, setIsEdit] = useState(undefined);
    const [confirmLoading, setConfimrLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [imageFile, setImageFile] = useState();
    const [imageUrl, setImageUrl] = useState();
    const [api, contextHolder] = notification.useNotification();

    useEffect(() => {
        if (user?.role !== 'admin') window.location.href = '/admin'
    }, [])

    const fetchUsers = async (search) => {
        try {
            let { data } = await axios.get(`/api/users?key=${search.key}&status=${search.status}&role=${search.role}`, {
                headers: {
                    Authorization: `Bearer ${token.split('|')[1]}`
                }
            });
            setUsers(data);
            setLoading(false)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchUsers(search);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    const handleChange = (info) => {
        setImageFile(info.file.originFileObj)
        getBase64(info.file.originFileObj, (url) => {
            setImageUrl(url);
        });
    };

    const columns = [
        {
            title: 'User  ',
            dataIndex: 'name',
            fixed: 'left',
            align: 'center',
            render: (text, record) => (
                <div className="d-flex align-items-center flex-nowrap">
                    <img
                        src={record.image === '' || record.image == null ? '/images/blank-avatar-photo-place-holder-600nw-1114445501.webp' : `/storage/${record.image}`}
                        alt={record.name}
                        width="60"
                        height="60"
                        className="lazy-image rounded-pill"
                    />
                    <div className="ms-5">
                        <div role='button'>{text}</div>
                        <span className="d-block fs-13px text-muted">{record.user_code}</span>
                    </div>
                </div>
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            align: 'center',
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            align: 'center',
        },
        {
            title: 'Role',
            dataIndex: 'role',
            align: 'center',
            render: (role) => role.charAt(0).toUpperCase() + role.slice(1)
        },
        {
            title: 'Status',
            dataIndex: 'status',
            align: 'center',
            render: (status) => (
                <span className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status !== 'active' ? 'alert-danger' : 'alert-success'} border-0 text-capitalize fs-12`}>
                    {status !== 'active' ? 'Deactive' : 'Active'}
                </span>
            ),
        },
        {
            title: 'Action',
            fixed: 'right',
            align: 'center',
            render: (_, record) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a role="button" onClick={async () => {
                        if (record.image) {
                            await getBase64(record.image, (dataUrl) => {
                                let fileData = dataURLtoFile(dataUrl, "imageName.jpg");
                                setImageFile(fileData)
                            })
                            setImageUrl(`/storage/${record.image}`)
                        }
                        form.setFieldsValue(record)
                        setIsEdit(record.id);
                        setOpen(true);
                    }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                        <i className="fa-solid fa-pen me-2"></i> Edit
                    </a>
                    <Popconfirm
                        title="Delete the user"
                        description="Are you sure to delete this user?"
                        onConfirm={async () => {
                            try {
                                let { statusText } = await axios.delete(`/api/users/${record.id}`);
                                if (statusText === 'OK') fetchUsers(search)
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

    return (
        <>
            {contextHolder}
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
                    title={`${isEdit ? 'Edit' : 'Add'} User`}
                    open={open}
                    footer={[
                        <div className="d-flex justify-content-end gap-5" key={1}>
                            <Button
                                style={{ background: 'white', border: 'none', color: 'black' }}
                                onClick={() => {
                                    setImageFile(undefined);
                                    setImageUrl(undefined)
                                    setIsEdit(undefined)
                                    setOpen(false);
                                    form.resetFields();
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                loading={confirmLoading}
                                style={{ background: '#4e7661', border: 'none', color: 'white' }}
                                onClick={() => {
                                    form.submit()
                                }}
                            >
                                OK
                            </Button>
                        </div>
                    ]}
                    onCancel={() => {
                        setImageFile(undefined);
                        setImageUrl(undefined)
                        setIsEdit(undefined)
                        setOpen(false)
                        form.resetFields();
                    }}
                >
                    <Form
                        name='form'
                        form={form}
                        layout='vertical'
                        onFinish={async (values) => {
                            setConfimrLoading(true);
                            const formData = new FormData();
                            for (const key in values) {
                                formData.append(key, values[key]);
                            }

                            if (imageFile) formData.append('image', imageFile);

                            try {
                                let { statusText } = isEdit ? await axios.post(`/api/users/update/${isEdit}`, formData) : await axios.post(`/api/users/add`, formData);
                                if (statusText === 'OK') {
                                    fetchUsers(search);
                                    setIsEdit(undefined)
                                    setOpen(false);
                                    setConfimrLoading(false);
                                    form.resetFields();
                                }
                            } catch (error) {
                                api.error({ message: 'Có lỗi xảy ra khi tạo người dùng!', description: error.response?.data.message || 'Vui lòng thử lại sau.' });
                            } finally {
                                setConfimrLoading(false)
                            }
                        }}
                    >
                        <Row gutter={[24, 24]}>
                            <Col sm={12}>
                                <Form.Item
                                    name='name'
                                    label='Name'
                                    rules={[
                                        { required: true }
                                    ]}
                                >
                                    <Input size="large" />
                                </Form.Item>
                            </Col>
                            <Col sm={12}>
                                <Form.Item
                                    name='phone'
                                    label='Phone Number'
                                    rules={[
                                        { required: true, message: '' },
                                        {
                                            validator: (_, value) => {
                                                if (!value) {
                                                    return Promise.reject(new Error('Please input your phone number!'));
                                                }
                                                if (!value.startsWith('0')) {
                                                    return Promise.reject(new Error('Phone number must start with 0!'));
                                                }
                                                if (!/^\d+$/.test(value)) {
                                                    return Promise.reject(new Error('Phone number must contain only numbers!'));
                                                }
                                                if (value.length !== 10) {
                                                    return Promise.reject(new Error('Phone number must be exactly 10 digits!'));
                                                }
                                                return Promise.resolve();
                                            },
                                        },
                                    ]}
                                >
                                    <Input prefix={'+84'} size="large" maxLength={10} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col sm={isEdit ? 24 : 12}>
                                <Form.Item
                                    name='email'
                                    label='Email'
                                    rules={[
                                        { required: true },
                                        {
                                            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: 'The input is not a valid email format!',
                                        },
                                    ]}
                                >
                                    <Input size="large" />
                                </Form.Item>
                            </Col>
                            {!isEdit ? (
                                <Col sm={12}>
                                    <Form.Item
                                        name='password'
                                        label='Password'
                                        rules={[
                                            { required: true },
                                            {
                                                validator: (_, value) => {
                                                    if (value && value.length < 4) {
                                                        return Promise.reject(new Error('Password must be at least 4 characters long!'));
                                                    }
                                                    return Promise.resolve();
                                                },
                                            },
                                        ]}
                                    >
                                        <Input.Password size="large" />
                                    </Form.Item>
                                </Col>
                            ) : ''}

                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col sm={12}>
                                <Form.Item
                                    name='status'
                                    label='Status'
                                    rules={[
                                        { required: true }
                                    ]}
                                >
                                    <Select size="large" options={[
                                        { value: 'active', label: "Active" },
                                        { value: 'deactive', label: "Deactive" },
                                    ]} />
                                </Form.Item>
                            </Col>
                            <Col sm={12}>
                                <Form.Item
                                    name='role'
                                    label='Role'
                                    rules={[
                                        { required: true }
                                    ]}
                                >
                                    <Select size="large" options={[
                                        { value: 'user', label: "User" },
                                        { value: 'employee', label: "Employee" },
                                        { value: 'admin', label: "Admin" },
                                    ]} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col sm={6}>
                                <Form.Item
                                    label="Avatar"
                                >
                                    <Upload
                                        name="avatar"
                                        showUploadList={false}
                                        listType="picture-card"
                                        className="avatar-uploader"
                                        onChange={handleChange}
                                        customRequest={() => { }}
                                    >
                                        {imageUrl ? (
                                            <Image
                                                preview={false}
                                                src={imageUrl}
                                                alt="avatar"
                                                style={{
                                                    width: '100%',
                                                    borderRadius: '10px'
                                                }}
                                            />
                                        ) : (
                                            <button
                                                style={{
                                                    border: 0,
                                                    background: 'none',
                                                }}
                                                type="button"
                                            >
                                                <PlusOutlined />
                                                <div
                                                    style={{
                                                        marginTop: 8,
                                                    }}
                                                >
                                                    Upload here
                                                </div>
                                            </button>
                                        )}
                                    </Upload>
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>
                </Modal>
            </ConfigFormAdmin >
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List User</h2>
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
                            setSearch({ ...search, key: event.target.value })
                        }} placeholder="Search by keyword" />
                        <div className='w-30 d-flex justify-content-end gap-5'>
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, role: value })
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Role' },
                                    { value: 'employee', label: 'Employee' },
                                    { value: 'user', label: 'User' },
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, status: value })
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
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
                            dataSource={users}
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

export default index;