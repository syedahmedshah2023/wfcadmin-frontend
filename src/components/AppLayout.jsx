import React, { useState } from 'react';
import { Layout, theme } from 'antd';
import AppHeader from './AppHeader';
import Sidebar from './Sidebar';
import ListView from './TimeAttendance/ListView';
const { Header, Sider, Content } = Layout;

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <Layout style={{ height: "100vh"}}>
        <Sidebar />
      <Layout>
        <AppHeader />
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
          }}
        >
          <ListView />
        </Content>
      </Layout>
    </Layout>
  );
};
export default AppLayout;