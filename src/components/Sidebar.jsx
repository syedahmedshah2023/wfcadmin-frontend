import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
  CalendarOutlined,
  DashboardOutlined
} from '@ant-design/icons';
import { Layout, Menu, theme } from 'antd';
const { Sider } = Layout;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <Sider trigger={null} collapsible collapsed={collapsed}>
    <div className="demo-logo-vertical" />
    <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={['2']}
        items={[
        {
            key: '1',
            icon: <DashboardOutlined />,
            label: 'Dashboard',
        },
        {
            key: '2',
            icon: <CalendarOutlined />,
            label: 'Time Attendance',
        }
        ]}
    />
    </Sider>
  );
};
export default Sidebar;