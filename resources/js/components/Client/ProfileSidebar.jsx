import { BarcodeOutlined, FileOutlined, UserOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

function ProfileSidebar() {
  const location = useLocation();
  const nav = useNavigate()

  const items = [
    {
      key: 'sub1',
      label: 'Tài khoản của tôi',
      icon: <UserOutlined />,
      children: [
        {
          key: 'my-account',
          label: <span style={{ width: '100%' }} onClick={() => nav('my-account')}>Hồ Sơ</span>,
        },
        {
          key: 'address',
          label: <span style={{ width: '100%' }} onClick={() => nav('address')}>Địa Chỉ</span>,
        },
        {
          key: 'change-password',
          label: <span style={{ width: '100%' }} onClick={() => nav('change-password')}>Đổi Mật Khẩu</span>,
        },
      ],
    },
    {
      type: 'divider',
    },
    {
      key: 'orders',
      label: <span style={{ width: '100%' }} onClick={() => nav('orders')}>Đơn mua</span>,
      icon: <FileOutlined />,
    },
    {
      type: 'divider',
    },
    {
      key: 'vouchers',
      label: <span style={{ width: '100%' }} onClick={() => nav('vouchers')}>Kho voucher</span>,
      icon: <BarcodeOutlined />,
    },
  ];

  return (
    <Menu
      onClick={() => { }}
      style={{
        width: 256,
      }}
      selectedKeys={[location.pathname.split('/')[2]]}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
    />
  )
}

export default ProfileSidebar
