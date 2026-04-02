import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Layout, Menu, Card, Spin } from 'antd';
import { HomeOutlined, DashboardOutlined, AlertOutlined } from '@ant-design/icons';
import { businessLogicStorage } from 'shared-utils';

const { Header, Content, Sider } = Layout;

const QualityApp = lazy(() => import('qualityApp'));

const QualityPage = () => {
  return (
    <div>
      <Card title="质量监控微应用">
        <div style={{ height: '600px' }}>
          <Suspense fallback={<Spin size="large" style={{ margin: '200px 0' }} />}>
            <QualityApp />
          </Suspense>
        </div>
      </Card>
    </div>
  );
};

function App() {
  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>
    },
    {
      key: '/quality',
      icon: <DashboardOutlined />,
      label: <Link to="/quality">质量监控</Link>
    },
    {
      key: '/quality/js-errors',
      icon: <AlertOutlined />,
      label: <Link to="/quality/js-errors">JS Errors</Link>
    }
  ];

  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#001529', padding: 0 }}>
          <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', padding: '0 24px', lineHeight: '64px' }}>
            Agent Platform
          </div>
        </Header>
        <Layout>
          <Sider width={200} style={{ background: '#f0f2f5' }}>
            <Menu mode="inline" style={{ height: '100%', borderRight: 0 }} items={menuItems}>
            </Menu>
          </Sider>
          <Layout style={{ padding: '24px' }}>
            <Content style={{ background: '#fff', padding: 24, margin: 0, minHeight: 280 }}>
              <Routes>
                <Route path="/" element={<Navigate to="/quality" replace />} />
                <Route path="/quality" element={<QualityPage />} />
              </Routes>
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </Router>
  );
}

export default App;