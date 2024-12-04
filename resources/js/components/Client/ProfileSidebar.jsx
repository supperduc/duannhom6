import { BarcodeOutlined, FileOutlined, UserOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import React from 'react'

const items = [
  {
    key: 'sub1',
    label: 'Tài khoản của tôi',
    icon: <UserOutlined />,
    children: [
      {
        key: 'i1',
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
  return (
    <Menu
      onClick={() => { }}
      style={{
        width: 256,
      }}
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
    />
  )
}

export default ProfileSidebar
