import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, Card, Spin, Typography } from 'antd';
import { HomeOutlined, DashboardOutlined, AlertOutlined } from '@ant-design/icons';
import { businessLogicStorage } from 'shared-utils';

const { Header, Content, Sider } = Layout;
const { Title, Paragraph } = Typography;

// Micro app imports
const DataDashboardPage = lazy(() => import('$qualityApp/data-dashboard'));
const JsErrorsPage = lazy(() => import('$qualityApp/js-errors'));
const AutomatedTestsPage = lazy(() => import('$qualityApp/automated-tests'));

// Unified micro app container
const MicroAppContainer = ({ app: App }: { app: React.ComponentType }) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <Suspense fallback={
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          backgroundColor: '#fff'
        }}>
          <Spin size="large" />
        </div>
      }>
        <App />
      </Suspense>
    </div>
  );
};

// Route configuration
const routeConfig = [
  {
    path: '/',
    component: () => (
      <div style={{ padding: '24px' }}>
        <Title level={2}>首页</Title>
        <Paragraph>
          欢迎使用 Agent Platform 系统。
        </Paragraph>
        <Paragraph>
          这是系统的首页，您可以通过左侧菜单导航到不同的功能模块。
        </Paragraph>
        <Card title="系统信息" style={{ marginTop: '24px' }}>
          <p>版本: 1.0.0</p>
          <p>状态: 运行中</p>
        </Card>
      </div>
    ),
    menuItem: {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>
    }
  },
  {
    path: '/quality',
    component: () => <MicroAppContainer app={DataDashboardPage} />,
    menuItem: {
      key: 'quality',
      icon: <DashboardOutlined />,
      label: '质量监控',
      children: [
        {
          key: '/quality/data-dashboard',
          label: <Link to="/quality/data-dashboard">数据大盘</Link>
        },
        {
          key: '/quality/js-errors',
          label: <Link to="/quality/js-errors">错误治理</Link>
        },
        {
          key: '/quality/automated-tests',
          label: <Link to="/quality/automated-tests">自动化用例</Link>
        }
      ]
    }
  },
  {
    path: '/quality/data-dashboard',
    component: () => <MicroAppContainer app={DataDashboardPage} />,
    menuItem: null // This is handled as a child in the quality menu item
  },
  {
    path: '/quality/js-errors',
    component: () => <MicroAppContainer app={JsErrorsPage} />,
    menuItem: null // This is handled as a child in the quality menu item
  },
  {
    path: '/quality/automated-tests',
    component: () => <MicroAppContainer app={AutomatedTestsPage} />,
    menuItem: null // This is handled as a child in the quality menu item
  }
];

function App() {
  // Extract menu items from route config
  const menuItems = routeConfig
    .filter(route => route.menuItem)
    .map(route => route.menuItem);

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
            <Menu mode="inline" style={{ height: '100%', borderRight: 0 }} items={menuItems as any}>
            </Menu>
          </Sider>
          <Layout style={{ padding: '24px', height: 'calc(100vh - 64px)' }}>
            <Content style={{ background: '#fff', padding: 24, margin: 0, height: '100%', overflow: 'hidden' }}>
              <Routes>
                {routeConfig.map((route, index) => (
                  <Route key={index} path={route.path} element={<route.component />} />
                ))}
              </Routes>
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </Router>
  );
}

export default App;