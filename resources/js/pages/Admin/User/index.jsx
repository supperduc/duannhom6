import { setNotification } from '@/js/redux/notification';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Col, Form, Image, Input, Modal, Popconfirm, Row, Select, Table, Upload } from 'antd';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const getBase64 = async (img, callback) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result));

    if (typeof img !== 'string') {
        reader.readAsDataURL(img);
    } else {
        const res = await fetch(`/storage/${img}`);
        const blob = await res.blob();
        reader.readAsDataURL(blob);
    }
};

const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length; // Change const to let
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
};

function UserManagement() {
    const dispatch = useDispatch(); // Khởi tạo dispatch
    const token = useSelector(state => state.user.accessToken);
    const user = useSelector(state => state.user.user);
    const [form] = Form.useForm();
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState({ key: '', status: '', role: '' });
    const [isEdit, setIsEdit] = useState(undefined);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [imageFile, setImageFile] = useState();
    const [imageUrl, setImageUrl] = useState();
    const [editingKey, setEditingKey] = useState('');
    const [editingStatus, setEditingStatus] = useState('');

    const isEditing = (record) => record.id === editingKey;

    const editStatus = (record) => {
        setEditingKey(record.id);
        setEditingStatus(record.status);
    };

    const saveStatus = async (key) => {
        try {
            const newData = [...users];
            const index = newData.findIndex((item) => key === item.id);
            if (index > -1) {
                const item = newData[index];
                const updatedRecord = { ...item, status: editingStatus }; // Cập nhật trạng thái
                newData.splice(index, 1, updatedRecord);
                setUsers(newData);
                setEditingKey('');
                if (updatedRecord.image) {
                    await getBase64(updatedRecord.image, (dataUrl) => {
                        const fileData = dataURLtoFile(dataUrl, "imageName.jpg");
                        setImageFile(fileData);
                    });
                    setImageUrl(`/storage/${updatedRecord.image}`);
                }
                const formData = new FormData();
                for (const key in updatedRecord) {
                    formData.append(key, updatedRecord[key]);
                }

                if (imageFile) formData.append('image', imageFile);
                // Gửi yêu cầu cập nhật đến server với tất cả thông tin
                await axios.post(`/api/users/update/${key}`, formData, {
                    headers: {
                        Authorization: `Bearer ${token.split('|')[1]}`
                    }
                });
            }
        } catch (err) {
            console.log('Error updating status:', err);
        }
    };


    useEffect(() => {
        if (user?.role !== 'admin') window.location.href = '/admin';
    }, [user]);

    const fetchUsers = useCallback(async (searchParams) => {
        try {
            const { data } = await axios.get(`/api/users?key=${searchParams.key}&status=${searchParams.status}&role=${searchParams.role}`, {
                headers: {
                    Authorization: `Bearer ${token.split('|')[1]}`
                }
            });
            setUsers(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    }, [token]);

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchUsers(search);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search, fetchUsers]);

    const handleChange = (info) => {
        setImageFile(info.file.originFileObj);
        getBase64(info.file.originFileObj, (url) => {
            setImageUrl(url);
        });
    };

    const columns = [
        {
            title: 'Người dùng',
            dataIndex: 'name',
            fixed: 'left',
            align: 'center',
            render: (text, record) => (
                <div className="d-flex align-items-center flex-nowrap">
                    <Image
                        src={record.image ? `/storage/${record.image}` : '/images/blank-avatar-photo-place-holder-600nw-1114445501.webp'}
                        alt={record.name}
                        className="lazy-image rounded-pill"
                        style={{ width: 70, height: 70 }}
                        preview={false}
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
            title: 'Số điện thoại',
            dataIndex: 'phone',
            align: 'center',
        },
        {
            title: 'Vai trò',
            dataIndex: 'role',
            align: 'center',
            render: (role) => {
                switch (role) {
                    case 'user':
                        return 'Người dùng';
                    case 'employee':
                        return 'Nhân viên';
                    default:
                        return role;
                }
            }
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            align: 'center',
            render: (status, record) => {
                const editable = isEditing(record);
                return editable ? (
                    <Select
                        value={editingStatus}
                        onChange={(value) => setEditingStatus(value)}
                        onBlur={() => saveStatus(record.id)} // Gọi hàm lưu khi blur
                        style={{ width: 120 }}
                    >
                        <Select.Option value="active">Hoạt động</Select.Option>
                        <Select.Option value="deactive">Ngừng hoạt động</Select.Option>
                    </Select>
                ) : (
                    <span
                        onClick={() => editStatus(record)} // Chỉ cần gọi editStatus
                        className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status !== 'active' ? 'alert-danger' : 'alert-success'} border-0 text-capitalize fs-12`}
                        style={{ cursor: 'pointer' }}
                    >
                        {status !== 'active' ? 'Ngừng hoạt động' : 'Hoạt động'}
                    </span>
                );
            },
        },
        // {
        //     title: 'Hành động',
        //     fixed: 'right',
        //     align: 'center',
        //     render: (_, record) => (
        //         <div className="d-flex flex-nowrap justify-content-center">
        //             <a role="button" onClick={async () => {
        //                 if (record.image) {
        //                     await getBase64(record.image, (dataUrl) => {
        //                         const fileData = dataURLtoFile(dataUrl, "imageName.jpg");
        //                         setImageFile(fileData);
        //                     });
        //                     setImageUrl(`/storage/${record.image}`);
        //                 }
        //                 form.setFieldsValue(record);
        //                 setIsEdit(record.id);
        //                 setOpen(true);
        //             }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
        //                 <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
        //             </a>
        //             <Popconfirm
        //                 title="Xóa người dùng"
        //                 description="Bạn có chắc chắn muốn xóa người dùng này không?"
        //                 onConfirm={async () => {
        //                     try {
        //                         const { statusText } = await axios.delete(`/api/users/${record.id}`);
        //                         if (statusText === 'OK') {
        //                             fetchUsers(search);
        //                             dispatch(setNotification({ type: 'success', message: 'Thành công!', description: 'Người dùng đã được xóa thành công.' }));
        //                         }
        //                     } catch (error) {
        //                         dispatch(setNotification({ type: 'error', message: 'Có lỗi xảy ra khi xóa người dùng!', description: error.response?.data.message || 'Vui lòng thử lại sau.' }));
        //                     }
        //                 }}
        //                 okText="Có"
        //                 cancelText="Không"
        //             >
        //                 <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
        //                     <i className="fa-solid fa-trash me-2"></i> Xóa
        //                 </button>
        //             </Popconfirm>
        //         </div>
        //     ),
        // },
    ];

    return (
        <>
            <Modal
                forceRender
                title={`${isEdit ? 'Chỉnh sửa' : 'Thêm'} Người dùng`}
                open={open}
                footer={[
                    <div className="d-flex justify-content-end gap-5" key={1}>
                        <Button
                            style={{ background: 'white', border: 'none', color: 'black' }}
                            onClick={() => {
                                setImageFile(undefined);
                                setImageUrl(undefined);
                                setIsEdit(undefined);
                                setOpen(false);
                                form.resetFields();
                            }}
                        >
                            Hủy
                        </Button>
                        <Button
                            loading={confirmLoading}
                            style={{ background: '#4e7661', border: 'none', color: 'white' }}
                            onClick={() => {
                                form.submit();
                            }}
                        >
                            OK
                        </Button>
                    </div>
                ]}
                onCancel={() => {
                    setImageFile(undefined);
                    setImageUrl(undefined);
                    setIsEdit(undefined);
                    setOpen(false);
                    form.resetFields();
                }}
            >
                <Form
                    name='form'
                    form={form}
                    layout='vertical'
                    onFinish={async (values) => {
                        setConfirmLoading(true);
                        const formData = new FormData();
                        for (const key in values) {
                            formData.append(key, values[key]);
                        }

                        if (imageFile) formData.append('image', imageFile);

                        try {
                            const { statusText } = isEdit ? await axios.post(`/api/users/update/${isEdit}`, formData, {
                                headers: {
                                    Authorization: `Bearer ${token.split('|')[1]}`
                                }
                            }) : await axios.post(`/api/users/add`, formData);
                            if (statusText === 'OK') {
                                fetchUsers(search);
                                setIsEdit(undefined);
                                setOpen(false);
                                setConfirmLoading(false);
                                form.resetFields();
                                dispatch(setNotification({ type: 'success', message: 'Thành công!', description: isEdit ? 'Người dùng đã được sửa thành công.' : 'Người dùng đã được tạo thành công.' }));
                            }
                        } catch (error) {
                            dispatch(setNotification({ type: 'error', message: 'Có lỗi xảy ra khi tạo hoặc sửa người dùng!', description: error.response?.data.message || 'Vui lòng thử lại sau.' }));
                        } finally {
                            setConfirmLoading(false);
                        }
                    }}
                >
                    <Row gutter={[24, 24]}>
                        <Col sm={12}>
                            <Form.Item
                                name='name'
                                label='Tên'
                                rules={[{ required: true }]}
                            >
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col sm={12}>
                            <Form.Item
                                name='phone'
                                label='Số điện thoại'
                                rules={[
                                    { required: true, message: '' },
                                    {
                                        validator: (_, value) => {
                                            if (!value) {
                                                return Promise.reject(new Error('Vui lòng nhập số điện thoại!'));
                                            }
                                            if (!value.startsWith('0')) {
                                                return Promise.reject(new Error('Số điện thoại phải bắt đầu bằng 0!'));
                                            }
                                            if (!/^\d+$/.test(value)) {
                                                return Promise.reject(new Error('Số điện thoại chỉ chứa các số!'));
                                            }
                                            if (value.length !== 10) {
                                                return Promise.reject(new Error('Số điện thoại phải có đúng 10 chữ số!'));
                                            }
                                            return Promise.resolve();
                                        },
                                    },
                                ]}
                            >
                                <Input
                                    size="large"
                                    maxLength={10}
                                    onKeyDown={(event) => {
                                        const isNumber = /[0-9]/.test(event.key);
                                        const isControlKey = event.ctrlKey || event.key === 'Backspace' || event.key === 'Delete';
                                        if (!isNumber && !isControlKey) {
                                            event.preventDefault();
                                        }
                                    }}
                                />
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
                                        message: 'Địa chỉ email không hợp lệ!',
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
                                    label='Mật khẩu'
                                    rules={[
                                        { required: true },
                                        {
                                            validator: (_, value) => {
                                                if (value && value.length < 4) {
                                                    return Promise.reject(new Error('Mật khẩu phải có ít nhất 4 ký tự!'));
                                                }
                                                return Promise.resolve();
                                            },
                                        },
                                    ]}
                                >
                                    <Input.Password size="large" />
                                </Form.Item>
                            </Col>
                        ) : null}
                    </Row>
                    <Row gutter={[24, 24]}>
                        <Col sm={12}>
                            <Form.Item
                                name='status'
                                label='Trạng thái'
                                rules={[{ required: true }]}
                            >
                                <Select size="large" options={[
                                    { value: 'active', label: "Hoạt động" },
                                    { value: 'deactive', label: "Ngừng hoạt động" },
                                ]} />
                            </Form.Item>
                        </Col>
                        <Col sm={12}>
                            <Form.Item
                                name='role'
                                label='Vai trò'
                                rules={[{ required: true }]}
                            >
                                <Select size="large" options={[
                                    { value: 'user', label: "Người dùng" },
                                    { value: 'employee', label: "Nhân viên" },
                                    { value: 'admin', label: "Quản trị viên" },
                                ]} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                        <Col sm={6}>
                            <Form.Item label="Ảnh đại diện">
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
                                            <div style={{ marginTop: 8 }}>Tải lên tại đây</div>
                                        </button>
                                    )}
                                </Upload>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Danh sách người dùng</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button size="large" style={{ background: '#4e7661', border: 'none', color: 'white' }} onClick={() => setOpen(true)}>
                        Tạo mới
                    </Button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-between">
                    <Input size="large" className='w-30' onChange={(event) => {
                        setSearch({ ...search, key: event.target.value });
                    }} placeholder="Tìm kiếm theo từ khóa" />
                    <div className='w-30 d-flex justify-content-end gap-5'>
                        <Select
                            onChange={(value) => {
                                setSearch({ ...search, role: value });
                            }}
                            style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                { value: '', label: 'Tất cả vai trò' },
                                { value: 'employee', label: 'Nhân viên' },
                                { value: 'user', label: 'Người dùng' },
                            ]} />
                        <Select
                            onChange={(value) => {
                                setSearch({ ...search, status: value });
                            }}
                            style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                { value: '', label: 'Tất cả trạng thái' },
                                { value: 'active', label: 'Hoạt động' },
                                { value: 'deactive', label: 'Ngừng hoạt động' },
                            ]} />
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <Table
                        bordered
                        dataSource={users}
                        loading={loading}
                        columns={columns}
                        rowKey="id"
                        pagination={{ pageSize: 5, showSizeChanger: false }}
                        scroll={{
                            x: 'max-content',
                        }}
                    />
                </div>
            </div>
        </>
    );
}

export default UserManagement;