import React from 'react';
import { Menu } from 'antd';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <Menu
      mode="inline"
      theme="dark"
      defaultSelectedKeys={['1']}
      style={{ height: '100%'}}
    >
      <Menu.Item key="1">
        <Link to="/student-form">Student Master</Link>
      </Menu.Item>
      <Menu.Item key="2">
        <Link to="/purchase-order">Purchase Order Master</Link>
      </Menu.Item>
    </Menu>
  );
};

export default Sidebar;
