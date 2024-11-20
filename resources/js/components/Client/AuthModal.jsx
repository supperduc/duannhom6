import { Button, Form, Input, Modal, Tabs } from 'antd';
import { useState } from 'react';
import ConfigFormAdmin from '../Admin/ConfigFormAdmin';
import { ConfigProvider } from 'antd';
import { useSelector } from 'react-redux';

const AuthModal = ({ open, onClose }) => {
    const theme = useSelector(state => state.toggleMode.theme)
    const [activeTab, setActiveTab] = useState("login");

    const handleLogin = (values) => {
        console.log('Login values:', values);
        onClose();
    };

    const handleRegister = (values) => {
        console.log('Register values:', values);
        onClose();
    };

    const items = [
        {
            key: 'login',
            label: 'Đăng Nhập',
            children: (
                <Form layout="vertical" onFinish={handleLogin}>
                    <Form.Item
                        label="Tên đăng nhập"
                        name="username"
                        rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
                    >
                        <Input placeholder="Tên đăng nhập" />
                    </Form.Item>
                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                    >
                        <Input.Password placeholder="Mật khẩu" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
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
                <Form layout="vertical" onFinish={handleRegister}>
                    <Form.Item
                        label="Tên đăng nhập"
                        name="username"
                        rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
                    >
                        <Input placeholder="Tên đăng nhập" />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
                    >
                        <Input placeholder="Email" />
                    </Form.Item>
                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                    >
                        <Input.Password placeholder="Mật khẩu" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Đăng Ký
                        </Button>
                    </Form.Item>
                </Form>
            ),
        },
    ];

    return (
        <ConfigFormAdmin>
            <Modal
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
                    <Tabs
                        defaultActiveKey="login"
                        activeKey={activeTab}
                        onChange={setActiveTab}
                        items={items}
                    />
                </ConfigProvider>
            </Modal>
        </ConfigFormAdmin>
    );
};

export default AuthModal;