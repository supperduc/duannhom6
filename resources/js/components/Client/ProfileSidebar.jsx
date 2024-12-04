import { BarcodeOutlined, FileOutlined, UserOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import React from 'react'
import { useLocation } from 'react-router-dom';

const items = [
  {
    key: 'sub1',
    label: 'Tài khoản của tôi',
    icon: <UserOutlined />,
    children: [
      {
        key: 'my-account',
        label: 'Hồ sơ',
      },
      {
        key: 'i2',
        label: 'Địa chỉ',
      },
      {
        key: 'i3',
        label: 'Đổi mật khẩu',
      },
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub2',
    label: 'Đơn mua',
    icon: <FileOutlined />,
  },
  {
    type: 'divider',
  },
  {
    key: 'sub3',
    label: 'Kho Voucher',
    icon: <BarcodeOutlined />,
  },
];

function ProfileSidebar() {
  const location = useLocation();

  return (
    <Menu
      onClick={() => { }}
      style={{
        width: 256,
      }}
      defaultSelectedKeys={[location.pathname.split('/')[2]]}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
    />
  )
}

export default ProfileSidebar
