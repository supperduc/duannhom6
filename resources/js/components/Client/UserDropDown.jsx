import React from 'react';
import { Dropdown, Menu, Button } from 'antd';

const DropdownMenu = () => {
  const menu = (
    <Menu>
      <Menu.Item key="1">Tài khoản của tôi</Menu.Item>
      <Menu.Item key="2">Đơn mua</Menu.Item>
      <Menu.Item key="3">Đăng xuất</Menu.Item>
    </Menu>
  );

  return (
    <Dropdown menu={menu} trigger={['click']}>
      <Button>Menu</Button>
    </Dropdown>
  );
};

export default DropdownMenu;