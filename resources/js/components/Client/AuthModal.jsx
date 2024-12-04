import { login } from '@/js/redux/user';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, ConfigProvider, Form, Input, Modal, Spin, Tabs, notification } from 'antd';
import axios from 'axios';
import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const AuthModal = ({ open, onClose }) => {
    const [loginForm] = Form.useForm();
    const [registerForm] = Form.useForm();
    const theme = useSelector((state) => state.toggleMode.theme);
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('login');
    const [loading, setLoading] = useState(false);
    const [api, contextHolder] = notification.useNotification();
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
                notification.success({
                    message: 'Thành công',
                    description: 'Đăng nhập thành công!',
                });
            } else {
                api.error({ message: 'Lỗi', description: data.message || 'Lỗi đăng nhập!' });
            }
        } catch (error) {
            api.error({
                message: 'Lỗi',
                description: error.response?.data?.message || 'Lỗi kết nối máy chủ!',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/register', values);
            if (data.status === 'success') {
                api.success({
                    message: 'Thành công',
                    description: 'Đăng ký thành công! Hãy đăng nhập để tiếp tục.',
                });
                loginForm.setFieldsValue({ email: values.email, password: values.password });
                registerForm.resetFields();
                setActiveTab('login');
            } else {
                api.error({ message: 'Lỗi', description: data.message || 'Lỗi đăng ký!' });
            }
        } catch (error) {
            api.error({
                message: 'Lỗi',
                description: error.response?.data?.message || 'Lỗi kết nối máy chủ!',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/forgot-password', {
                email: values.email,
                newPassword: values.newPassword,
            });
            if (data.status === 'success') {
                notification.success({
                    message: 'Thành công',
                    description: 'Mật khẩu đã được đặt lại thành công!',
                });
                setIsResetPassword(false);
                loginForm.resetFields();
            } else {
                notification.error({ message: 'Lỗi', description: data.message || 'Lỗi đặt lại mật khẩu!' });
            }
        } catch (error) {
            notification.error({
                message: 'Lỗi',
                description: 'Không thể kết nối đến máy chủ!',
            });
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

                        {isResetPassword && (
                            <>
                                <Form.Item
                                    label="Mật khẩu mới"
                                    name="newPassword"
                                    rules={[{ required: true, message: 'Vui lòng nhập mật khẩu mới!' }]}
                                >
                                    <Input.Password placeholder="Mật khẩu mới" size="large" />
                                </Form.Item>
                                <Form.Item
                                    label="Nhập lại mật khẩu mới"
                                    name="confirmNewPassword"
                                    rules={[
                                        { required: true, message: 'Vui lòng nhập lại mật khẩu mới!' },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (!value || getFieldValue('newPassword') === value) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(new Error('Mật khẩu không khớp!'));
                                            },
                                        }),
                                    ]}
                                >
                                    <Input.Password placeholder="Nhập lại mật khẩu mới" size="large" />
                                </Form.Item>
                            </>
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
        <>
            {contextHolder}
            <Modal title="Đăng Nhập / Đăng Ký" forceRender open={open} onCancel={onClose} footer={null}>
                <ConfigProvider
                    theme={{
                        components: {
                            Tabs: {
                                itemColor: theme === 'dark' ? 'white' : 'black',
                            },
                        },
                    }}
                >
                    <Spin spinning={loading} size="large" tip="Loading..." indicator={<LoadingOutlined />}>
                        <Tabs defaultActiveKey="login" activeKey={activeTab} onChange={setActiveTab} items={items} />
                    </Spin>
                </ConfigProvider>
            </Modal>
        </>
    );
};

export default AuthModal;
