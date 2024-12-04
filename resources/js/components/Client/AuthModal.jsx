import { login } from '@/js/redux/user';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, ConfigProvider, Form, Input, Modal, Spin, Tabs, notification } from 'antd';
import axios from 'axios';
import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ConfigFormAdmin from '../Admin/ConfigFormAdmin';

const AuthModal = ({ open, onClose }) => {
    const [loginForm] = Form.useForm();
    const [register] = Form.useForm();
    const theme = useSelector(state => state.toggleMode.theme);
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState("login");
    const [loading, setLoading] = useState(false);
    const [api, contextHolder] = notification.useNotification();

    const handleLogin = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/login', values);
            if (data.status === 'success') {
                localStorage.setItem('accessToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                dispatch(login({ accessToken: data.token, user: data.user }));
                loginForm.resetFields();
                register.resetFields();
                onClose();
                notification.success({
                    message: 'Success',
                    description: "Đăng nhập thành công!",
                    placement: 'topRight',
                    duration: 2
                });
            } else {
                api.error({ message: 'Error', description: data.message || 'Đã xảy ra lỗi khi đăng nhập!', placement: 'topRight' });
            }
        } catch (error) {
            api.error({ message: 'Error', description: error.response.data.message, placement: 'topRight' });
            if (error.response.data.message === 'Tài khoản không tồn tại, vui lòng đăng ký') {
                const email = loginForm.getFieldValue('email');
                const password = loginForm.getFieldValue('password');
                register.resetFields();
                register.setFieldsValue({ email, password });
                setActiveTab('register');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (values) => {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/account/register', values);
            if (data.status === 'success') {
                api.success({ message: 'Success', description: data.message, placement: 'topRight' });
                // Chuyển email và mật khẩu sang form đăng nhập
                loginForm.resetFields();
                loginForm.setFieldsValue({ email: values.email, password: values.password });
                setActiveTab('login');
                register.resetFields();
            } else {
                api.error({ message: 'Error', description: data.message || 'Đã xảy ra lỗi khi đăng ký!', placement: 'topRight' });
            }
        } catch {
            api.error({ message: 'Error', description: 'Đã xảy ra lỗi khi kết nối đến máy chủ!', placement: 'topRight' });
        } finally {
            setLoading(false);
        }
    };

    const items = useMemo(() => [
        {
            key: 'login',
            label: 'Đăng Nhập',
            children: (
                <Form form={loginForm} layout="vertical" onFinish={handleLogin}>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
                    >
                        <Input placeholder="Email" size='large' />
                    </Form.Item>
                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                    >
                        <Input.Password placeholder="Mật khẩu" size='large' />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block style={{
                            backgroundColor: '#4e7661',
                        }}>
                            Đăng Nhập
                        </Button>
                    </Form.Item>
                </Form>
            ),
        },
        {
            key: 'register',
            label: 'Đăng Ký',
            children: (
                <Form form={register} layout="vertical" onFinish={handleRegister}>
                    <Form.Item
                        label="Tên đăng nhập"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
                    >
                        <Input placeholder="Tên đăng nhập" size='large' />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
                    >
                        <Input placeholder="Email" size='large' />
                    </Form.Item>
                    <Form.Item label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                    >
                        <Input.Password placeholder="Mật khẩu" size='large' />
                    </Form.Item>
                    <Form.Item
                        label="Nhập lại mật khẩu"
                        name="rePassword"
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
                        <Input.Password placeholder="Nhập lại mật khẩu" size='large' />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block style={{
                            backgroundColor: '#4e7661',
                        }}>
                            Đăng Ký
                        </Button>
                    </Form.Item>
                </Form>
            ),
        }
    ], [login, register]);

    return (
        <>
            {contextHolder}
            <ConfigFormAdmin>
                <Modal
                    forceRender
                    title="Đăng Nhập / Đăng Ký"
                    open={open}
                    onCancel={onClose}
                    footer={null}
                >
                    <ConfigProvider
                        theme={{
                            components: {
                                Tabs: {
                                    itemColor: theme === 'dark' ? 'white' : 'black',
                                }
                            }
                        }}
                    >
                        <Spin spinning={loading} size="large" tip="Loading..." indicator={<LoadingOutlined />}>
                            <Tabs
                                defaultActiveKey="login"
                                activeKey={activeTab}
                                onChange={setActiveTab}
                                items={items}
                            />
                        </Spin>
                    </ConfigProvider>
                </Modal>
            </ConfigFormAdmin>
        </>
    );
};

export default AuthModal;