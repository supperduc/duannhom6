import { setNotification } from '@/js/redux/notification';
import { login } from '@/js/redux/user';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Spin, Tabs } from 'antd';
import axios from 'axios';
import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

const AuthModal = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const [loginForm] = Form.useForm();
    const [registerForm] = Form.useForm();
    const [activeTab, setActiveTab] = useState('login');
    const [loading, setLoading] = useState(false);
    const [isResetPassword, setIsResetPassword] = useState(false);

    const handleLogin = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/login', values);
            if (data.status === 'success') {
                localStorage.setItem('accessToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                dispatch(login({ accessToken: data.token, user: data.user }));
                loginForm.resetFields();
                registerForm.resetFields();
                onClose();
                dispatch(setNotification({
                    type: 'success',
                    message: 'Thành công!',
                    description: 'Đăng nhập thành công!',
                }));
            } else {
                dispatch(setNotification({
                    type: 'error',
                    message: 'Lỗi',
                    description: data.message || 'Lỗi đăng nhập!',
                }));
            }
        } catch (error) {
            dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: error.response?.data?.message || 'Lỗi kết nối máy chủ!',
            }));
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/register', values);
            if (data.status === 'success') {
                dispatch(setNotification({
                    type: 'success',
                    message: 'Thành công',
                    description: 'Đăng ký thành công! Vui lòng kiểm tra email xác minh.',
                }));
                loginForm.setFieldsValue({ email: values.email, password: values.password });
                registerForm.resetFields();
                setActiveTab('login');
            } else {
                dispatch(setNotification({
                    type: 'error',
                    message: 'Lỗi',
                    description: data.message || 'Lỗi đăng ký!',
                }));
            }
        } catch (error) {
            dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: error.response?.data?.message || 'Lỗi kết nối máy chủ!',
            }));
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (values) => {
        setLoading(true);
        try {
            const { data, statusText } = await axios.post('/api/account/forgot-password', {
                email: values.email,
            });
            if (statusText === 'OK') {
                dispatch(setNotification({
                    type: 'success',
                    message: 'Thành công',
                    description: 'Mật khẩu đã được đặt lại thành công!',
                }));
                setIsResetPassword(false);
                loginForm.resetFields();
            } else {
                dispatch(setNotification({
                    type: 'error',
                    message: 'Lỗi',
                    description: data.message || 'Lỗi đặt lại mật khẩu!',
                }));
            }
        } catch (error) {
            dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: 'Không thể kết nối đến máy chủ!',
            }));
        } finally {
            setLoading(false);
        }
    };

    const items = useMemo(
        () => [
            {
                key: 'login',
                label: 'Đăng Nhập',
                children: (
                    <Form
                        form={loginForm}
                        layout="vertical"
                        onFinish={isResetPassword ? handleResetPassword : handleLogin}
                    >
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Vui lòng nhập email!' },
                                { type: 'email', message: 'Email không hợp lệ!' },
                            ]}
                        >
                            <Input placeholder="Email" size="large" />
                        </Form.Item>

                        {!isResetPassword && (
                            <Form.Item
                                label="Mật khẩu"
                                name="password"
                                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                            >
                                <Input.Password placeholder="Mật khẩu" size="large" />
                            </Form.Item>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
                            {!isResetPassword ? (
                                <Button type="link" onClick={() => setIsResetPassword(true)} style={{ padding: 0 }}>
                                    Quên mật khẩu?
                                </Button>
                            ) : (
                                <Button type="link" onClick={() => setIsResetPassword(false)} style={{ padding: 0 }}>
                                    Quay lại đăng nhập
                                </Button>
                            )}
                        </div>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                style={{ backgroundColor: '#4e7661' }}
                            >
                                {isResetPassword ? 'Đặt lại mật khẩu' : 'Đăng Nhập'}
                            </Button>
                        </Form.Item>
                    </Form>
                ),
            },
            {
                key: 'register',
                label: 'Đăng Ký',
                children: (
                    <Form form={registerForm} layout="vertical" onFinish={handleRegister}>
                        <Form.Item
                            label="Tên đăng nhập"
                            name="name"
                            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
                        >
                            <Input placeholder="Tên đăng nhập" size="large" />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Vui lòng nhập email!' },
                                { type: 'email', message: 'Email không hợp lệ!' },
                            ]}
                        >
                            <Input placeholder="Email" size="large" />
                        </Form.Item>
                        <Form.Item
                            label="Mật khẩu"
                            name="password"
                            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                        >
                            <Input.Password placeholder="Mật khẩu" size="large" />
                        </Form.Item>
                        <Form.Item
                            label="Nhập lại mật khẩu"
                            name="confirmPassword"
                            rules={[
                                { required: true, message: 'Vui lòng nhập lại mật khẩu!' },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('Mật khẩu không khớp!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password placeholder="Nhập lại mật khẩu" size="large" />
                        </Form.Item>
                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                style={{ backgroundColor: '#4e7661' }}
                            >
                                Đăng Ký
                            </Button>
                        </Form.Item>
                    </Form>
                ),
            },
        ],
        [isResetPassword],
    );

    return (
        <Modal title="Đăng Nhập / Đăng Ký" forceRender open={open} onCancel={onClose} footer={null}>
            {loading && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(255, 255, 255, 0.7)', // Màu nền với độ mờ
                    zIndex: 999 // Đảm bảo rằng lớp phủ nằm trên các thành phần khác
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 1000 // Đảm bảo rằng Spin nằm trên lớp phủ
                    }}>
                        <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
                    </div>
                </div>
            )}
            <Tabs defaultActiveKey="login" activeKey={activeTab} onChange={setActiveTab} items={items} />
        </Modal>
    );
};

export default AuthModal;